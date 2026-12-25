import Service from '../models/Service.js';
import { isDbConnected, getJsonData, saveJsonData } from '../utils/jsonStore.js';

const slugify = (text) =>
  (text || 'service')
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');

const sanitize = (body = {}) => {
  const clean = { ...body };
  delete clean._id;
  delete clean.__v;
  if (clean.displayOrder !== undefined) clean.displayOrder = Number(clean.displayOrder) || 1;
  return clean;
};

export const getServices = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const services = await Service.find({ isPublished: true }).sort({ displayOrder: 1 });
      return res.json({ success: true, count: services.length, services });
    }
    const services = getJsonData('services')
      .filter((s) => s.isPublished !== false)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    res.json({ success: true, count: services.length, services });
  } catch (error) {
    next(error);
  }
};

export const getServiceBySlug = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const service = await Service.findOne({ slug: req.params.slug, isPublished: true });
      if (!service) {
        return res.status(404).json({ success: false, message: 'Service not found.' });
      }
      return res.json({ success: true, service });
    }
    const service = getJsonData('services').find((s) => s.slug === req.params.slug && s.isPublished !== false);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({ success: true, service });
  } catch (error) {
    next(error);
  }
};

export const getAllServicesAdmin = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const services = await Service.find().sort({ displayOrder: 1 });
      return res.json({ success: true, count: services.length, services });
    }
    const services = getJsonData('services').sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    res.json({ success: true, count: services.length, services });
  } catch (error) {
    next(error);
  }
};

export const createService = async (req, res, next) => {
  try {
    const serviceData = sanitize(req.body);
    if (!serviceData.title || !serviceData.title.trim()) {
      return res.status(400).json({ success: false, message: 'Service title is required.' });
    }
    serviceData.slug = slugify(serviceData.slug || serviceData.title);

    if (isDbConnected()) {
      const existing = await Service.findOne({ slug: serviceData.slug });
      if (existing) serviceData.slug = `${serviceData.slug}-${Date.now()}`;
      const service = await Service.create(serviceData);
      return res.status(201).json({ success: true, message: 'Service created successfully.', service });
    }

    const list = getJsonData('services');
    if (list.some((s) => s.slug === serviceData.slug)) {
      serviceData.slug = `${serviceData.slug}-${Date.now()}`;
    }
    const service = {
      ...serviceData,
      _id: 'svc_' + Date.now(),
      benefits: Array.isArray(serviceData.benefits) ? serviceData.benefits : [],
      displayOrder: serviceData.displayOrder || list.length + 1,
      isPublished: serviceData.isPublished !== false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.push(service);
    saveJsonData('services', list);
    res.status(201).json({ success: true, message: 'Service created successfully.', service });
  } catch (error) {
    next(error);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const updates = sanitize(req.body);

    if (isDbConnected()) {
      const service = await Service.findByIdAndUpdate(req.params.id, updates, {
        new: true,
        runValidators: true,
      });
      if (!service) {
        return res.status(404).json({ success: false, message: 'Service not found.' });
      }
      return res.json({ success: true, message: 'Service updated successfully.', service });
    }

    const list = getJsonData('services');
    const idx = list.findIndex((s) => s._id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    list[idx] = { ...list[idx], ...updates, updatedAt: new Date().toISOString() };
    saveJsonData('services', list);
    res.json({ success: true, message: 'Service updated successfully.', service: list[idx] });
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const service = await Service.findByIdAndDelete(req.params.id);
      if (!service) {
        return res.status(404).json({ success: false, message: 'Service not found.' });
      }
      return res.json({ success: true, message: 'Service deleted successfully.' });
    }

    const list = getJsonData('services');
    const filtered = list.filter((s) => s._id !== req.params.id);
    if (filtered.length === list.length) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    saveJsonData('services', filtered);
    res.json({ success: true, message: 'Service deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
