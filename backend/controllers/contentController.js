import WebsiteSettings from '../models/WebsiteSettings.js';
import Project from '../models/Project.js';
import Enquiry from '../models/Enquiry.js';
import Service from '../models/Service.js';
import BlogArticle from '../models/BlogArticle.js';
import Testimonial from '../models/Testimonial.js';
import { isDbConnected, getJsonData, saveJsonData } from '../utils/jsonStore.js';

const DEFAULT_WEBSITE_SETTINGS = {
  heroHeadline: 'Crafting Spaces of Quiet Permanence',
  heroSubheadline:
    'A multidisciplinary architecture and interior design studio in Zirakpur, delivering bespoke residences across Chandigarh, Mohali, and the tri-city region.',
  heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
  studioIntroTitle: 'Architecture Wonders — Established 2023',
  studioIntroDescription:
    'Founded in 2023 with an uncompromising devotion to spatial purity, natural illumination, and bespoke residential craftsmanship. Architecture Wonders brings over 50+ completed home interior projects across Zirakpur, Chandigarh, and Mohali.',
  contactPhone: '+91 6280 609 005',
  contactWhatsapp: '+91 6280 609 005',
  contactEmail: 'architecturewonders05@gmail.com',
  contactAddress:
    'Shop No. 8, First Floor, Star City Business Plaza, VIP Road, Near VCare Hospital, Zirakpur, Punjab – 140603',
  googleMapsUrl:
    'https://www.google.co.in/maps/place/Star+City+Business+Plaza,+Vip+Road+Zirakpur+Distt.+SAS+Nagar(Mohali)/@30.639488,76.8138192,17z/data=!3m1!4b1!4m6!3m5!1s0x390feb8a815f974f:0x50be1e51f848b644!8m2!3d30.639488!4d76.8163941!16s%2Fg%2F11v_26gqqg',
  instagramUrl: 'https://www.instagram.com/architecturewonders05/',
  instagramHandle: '@architecturewonders05',
  ga4MeasurementId: '',
  gscVerificationCode: '',
};

export const getWebsiteSettings = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      let settings = await WebsiteSettings.findOne();
      if (!settings) settings = await WebsiteSettings.create({});
      return res.json({ success: true, settings });
    }
    const settings = getJsonData('websiteSettings', DEFAULT_WEBSITE_SETTINGS);
    res.json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};

export const updateWebsiteSettings = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    delete updates._id;
    delete updates.__v;

    if (isDbConnected()) {
      let settings = await WebsiteSettings.findOne();
      if (!settings) settings = new WebsiteSettings();
      Object.assign(settings, updates);
      await settings.save();
      return res.json({
        success: true,
        message: 'Website content updated successfully.',
        settings,
      });
    }

    const current = getJsonData('websiteSettings', DEFAULT_WEBSITE_SETTINGS);
    const merged = { ...current, ...updates, updatedAt: new Date().toISOString() };
    saveJsonData('websiteSettings', merged);
    res.json({
      success: true,
      message: 'Website content updated successfully.',
      settings: merged,
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboardStats = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const [
        totalProjects,
        publishedProjects,
        totalEnquiries,
        newEnquiries,
        convertedEnquiries,
        totalBlogArticles,
        publishedTestimonials,
        totalServices,
      ] = await Promise.all([
        Project.countDocuments(),
        Project.countDocuments({ isPublished: true }),
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: 'New' }),
        Enquiry.countDocuments({ status: 'Converted' }),
        BlogArticle.countDocuments({ isPublished: true }),
        Testimonial.countDocuments({ isPublished: true }),
        Service.countDocuments({ isPublished: true }),
      ]);

      const recentEnquiries = await Enquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('referenceNumber name phone email enquiryType status createdAt calculatorBreakdown');

      return res.json({
        success: true,
        stats: {
          totalProjects,
          publishedProjects,
          totalEnquiries,
          newEnquiries,
          convertedEnquiries,
          totalBlogArticles,
          publishedTestimonials,
          totalServices,
        },
        recentEnquiries,
      });
    }

    const projects = getJsonData('projects');
    const enquiries = getJsonData('enquiries');
    const blog = getJsonData('blog');
    const testimonials = getJsonData('testimonials');
    const services = getJsonData('services');

    res.json({
      success: true,
      stats: {
        totalProjects: projects.length,
        publishedProjects: projects.filter((p) => p.isPublished !== false).length,
        totalEnquiries: enquiries.length,
        newEnquiries: enquiries.filter((e) => e.status === 'New').length,
        convertedEnquiries: enquiries.filter((e) => e.status === 'Converted').length,
        totalBlogArticles: blog.filter((b) => b.isPublished !== false).length,
        publishedTestimonials: testimonials.filter((t) => t.isPublished !== false).length,
        totalServices: services.filter((s) => s.isPublished !== false).length,
      },
      recentEnquiries: enquiries.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};
