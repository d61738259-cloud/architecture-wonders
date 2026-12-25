import Testimonial from '../models/Testimonial.js';
import { isDbConnected, getJsonData, saveJsonData } from '../utils/jsonStore.js';

const sanitize = (body = {}) => {
  const clean = { ...body };
  delete clean._id;
  delete clean.__v;
  if (clean.rating !== undefined) clean.rating = Math.min(5, Math.max(1, Number(clean.rating) || 5));
  return clean;
};

export const getPublicTestimonials = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const testimonials = await Testimonial.find({ isPublished: true }).sort({
        displayOrder: 1,
        createdAt: -1,
      });
      return res.json({ success: true, count: testimonials.length, testimonials });
    }
    const testimonials = getJsonData('testimonials').filter((t) => t.isPublished !== false);
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    next(error);
  }
};

export const getAllTestimonialsAdmin = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const testimonials = await Testimonial.find().sort({ displayOrder: 1, createdAt: -1 });
      return res.json({ success: true, count: testimonials.length, testimonials });
    }
    const testimonials = getJsonData('testimonials');
    res.json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    next(error);
  }
};

export const createTestimonial = async (req, res, next) => {
  try {
    const data = sanitize(req.body);
    if (!data.clientName || !data.reviewText) {
      return res.status(400).json({ success: false, message: 'Client name and review text are required.' });
    }

    if (isDbConnected()) {
      const testimonial = await Testimonial.create(data);
      return res.status(201).json({ success: true, message: 'Testimonial added successfully.', testimonial });
    }

    const list = getJsonData('testimonials');
    const testimonial = {
      ...data,
      _id: 't_' + Date.now(),
      rating: data.rating || 5,
      isPublished: data.isPublished !== false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.unshift(testimonial);
    saveJsonData('testimonials', list);
    res.status(201).json({ success: true, message: 'Testimonial added successfully.', testimonial });
  } catch (error) {
    next(error);
  }
};

export const updateTestimonial = async (req, res, next) => {
  try {
    const updates = sanitize(req.body);

    if (isDbConnected()) {
      const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, updates, {
        new: true,
        runValidators: true,
      });
      if (!testimonial) {
        return res.status(404).json({ success: false, message: 'Testimonial not found.' });
      }
      return res.json({ success: true, message: 'Testimonial updated successfully.', testimonial });
    }

    const list = getJsonData('testimonials');
    const idx = list.findIndex((t) => t._id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }
    list[idx] = { ...list[idx], ...updates, updatedAt: new Date().toISOString() };
    saveJsonData('testimonials', list);
    res.json({ success: true, message: 'Testimonial updated successfully.', testimonial: list[idx] });
  } catch (error) {
    next(error);
  }
};

export const deleteTestimonial = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
      if (!testimonial) {
        return res.status(404).json({ success: false, message: 'Testimonial not found.' });
      }
      return res.json({ success: true, message: 'Testimonial removed successfully.' });
    }

    const list = getJsonData('testimonials');
    const filtered = list.filter((t) => t._id !== req.params.id);
    if (filtered.length === list.length) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }
    saveJsonData('testimonials', filtered);
    res.json({ success: true, message: 'Testimonial removed successfully.' });
  } catch (error) {
    next(error);
  }
};
