import Enquiry from '../models/Enquiry.js';
import { calculateInteriorEstimate } from '../services/calculationService.js';
import { notifyAdminViaWhatsApp } from '../services/whatsappService.js';
import { isDbConnected, getJsonData, saveJsonData } from '../utils/jsonStore.js';

const generateReferenceNumber = () => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `AW-${dateStr}-${randomSuffix}`;
};

// @route POST /api/enquiries/submit
export const submitEnquiry = async (req, res, next) => {
  try {
    const {
      enquiryType = 'general_contact',
      name,
      phone,
      email,
      message,
      propertyType,
      propertyCategory,
      propertyLocation,
      propertyAreaSqFt,
      serviceRequired,
      selectedServiceSlugs,
    } = req.body;

    if (!name || !phone || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone number, and email address are required.',
      });
    }

    const referenceNumber = generateReferenceNumber();
    let calculatorBreakdown = null;

    if (enquiryType === 'calculator_estimate') {
      const calculation = await calculateInteriorEstimate({
        areaSqFt: propertyAreaSqFt,
        propertyCategory,
        propertyType,
        selectedServiceSlugs: selectedServiceSlugs || [],
      });

      calculatorBreakdown = {
        baseRatePerSqFt: calculation.baseRatePerSqFt,
        baseCost: calculation.baseCost,
        selectedServices: calculation.selectedServices,
        additionalServicesCost: calculation.additionalServicesCost,
        estimatedGrandTotal: calculation.estimatedGrandTotal,
        currency: calculation.currencySymbol,
      };
    }

    let enquiry;
    const record = {
      referenceNumber,
      enquiryType,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      message: (message || '').trim(),
      propertyType: propertyType || '',
      propertyCategory: propertyCategory || '',
      propertyLocation: propertyLocation || '',
      propertyAreaSqFt: propertyAreaSqFt ? Number(propertyAreaSqFt) : 0,
      serviceRequired: serviceRequired || '',
      calculatorBreakdown,
      status: 'New',
      internalNotes: [],
      clientIp: req.ip || req.headers['x-forwarded-for'] || '',
      userAgent: req.headers['user-agent'] || '',
    };

    if (isDbConnected()) {
      enquiry = await Enquiry.create(record);
    } else {
      const list = getJsonData('enquiries');
      enquiry = {
        ...record,
        _id: 'enq_' + Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      list.unshift(enquiry);
      saveJsonData('enquiries', list);
    }

    notifyAdminViaWhatsApp(enquiry).catch((err) =>
      console.error('[WhatsApp Notification Error]', err.message)
    );

    res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our architectural team will reach out to you shortly.',
      referenceNumber,
      enquiryId: enquiry._id,
      breakdown: calculatorBreakdown,
    });
  } catch (error) {
    next(error);
  }
};

// Admin Endpoints
export const getEnquiries = async (req, res, next) => {
  try {
    const { status, type, search, page = 1, limit = 50 } = req.query;

    if (isDbConnected()) {
      const query = {};
      if (status && status !== 'All') query.status = status;
      if (type && type !== 'All') query.enquiryType = type;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { phone: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { referenceNumber: { $regex: search, $options: 'i' } },
        ];
      }

      const skip = (Number(page) - 1) * Number(limit);
      const total = await Enquiry.countDocuments(query);
      const enquiries = await Enquiry.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));

      return res.json({
        success: true,
        count: enquiries.length,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        enquiries,
      });
    }

    let list = getJsonData('enquiries');
    if (status && status !== 'All') list = list.filter((e) => e.status === status);
    if (type && type !== 'All') list = list.filter((e) => e.enquiryType === type);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(
        (e) =>
          (e.name || '').toLowerCase().includes(s) ||
          (e.phone || '').toLowerCase().includes(s) ||
          (e.email || '').toLowerCase().includes(s) ||
          (e.referenceNumber || '').toLowerCase().includes(s)
      );
    }
    const skip = (Number(page) - 1) * Number(limit);
    const enquiries = list.slice(skip, skip + Number(limit));
    res.json({
      success: true,
      count: enquiries.length,
      total: list.length,
      page: Number(page),
      totalPages: Math.ceil(list.length / Number(limit)),
      enquiries,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['New', 'Contacted', 'In Progress', 'Converted', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    if (isDbConnected()) {
      const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
      if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found.' });
      return res.json({ success: true, message: `Enquiry status updated to ${status}.`, enquiry });
    }

    const list = getJsonData('enquiries');
    const idx = list.findIndex((e) => e._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    list[idx] = { ...list[idx], status, updatedAt: new Date().toISOString() };
    saveJsonData('enquiries', list);
    res.json({ success: true, message: `Enquiry status updated to ${status}.`, enquiry: list[idx] });
  } catch (error) {
    next(error);
  }
};

export const addEnquiryNote = async (req, res, next) => {
  try {
    const { note } = req.body;
    if (!note || !note.trim()) {
      return res.status(400).json({ success: false, message: 'Note text cannot be empty.' });
    }

    const newNote = {
      note: note.trim(),
      author: req.admin?.name || 'Admin',
      createdAt: new Date().toISOString(),
    };

    if (isDbConnected()) {
      const enquiry = await Enquiry.findById(req.params.id);
      if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found.' });
      enquiry.internalNotes.push(newNote);
      await enquiry.save();
      return res.json({ success: true, message: 'Internal note added.', notes: enquiry.internalNotes });
    }

    const list = getJsonData('enquiries');
    const idx = list.findIndex((e) => e._id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    list[idx].internalNotes = [...(list[idx].internalNotes || []), newNote];
    list[idx].updatedAt = new Date().toISOString();
    saveJsonData('enquiries', list);
    res.json({ success: true, message: 'Internal note added.', notes: list[idx].internalNotes });
  } catch (error) {
    next(error);
  }
};

export const deleteEnquiry = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
      if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found.' });
      return res.json({ success: true, message: 'Enquiry deleted successfully.' });
    }

    const list = getJsonData('enquiries');
    const filtered = list.filter((e) => e._id !== req.params.id);
    if (filtered.length === list.length) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }
    saveJsonData('enquiries', filtered);
    res.json({ success: true, message: 'Enquiry deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
