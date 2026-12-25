import BlogArticle from '../models/BlogArticle.js';
import { isDbConnected, getJsonData, saveJsonData } from '../utils/jsonStore.js';

const slugify = (text) =>
  (text || 'article')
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
  return clean;
};

export const getPublicArticles = async (req, res, next) => {
  try {
    const { category, page = 1, limit = 9, tag } = req.query;

    if (isDbConnected()) {
      const query = { isPublished: true };
      if (category && category !== 'All') query.category = category;
      if (tag) query.tags = tag;

      const skip = (Number(page) - 1) * Number(limit);
      const total = await BlogArticle.countDocuments(query);
      const articles = await BlogArticle.find(query)
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .select('-content');

      return res.json({
        success: true,
        count: articles.length,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        articles,
      });
    }

    let list = getJsonData('blog').filter((a) => a.isPublished !== false);
    if (category && category !== 'All') list = list.filter((a) => a.category === category);
    if (tag) list = list.filter((a) => (a.tags || []).includes(tag));
    const total = list.length;
    const skip = (Number(page) - 1) * Number(limit);
    const articles = list.slice(skip, skip + Number(limit));
    res.json({
      success: true,
      count: articles.length,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      articles,
    });
  } catch (error) {
    next(error);
  }
};

export const getArticleBySlug = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const article = await BlogArticle.findOne({ slug: req.params.slug, isPublished: true });
      if (!article) {
        return res.status(404).json({ success: false, message: 'Article not found.' });
      }
      const relatedArticles = await BlogArticle.find({
        category: article.category,
        _id: { $ne: article._id },
        isPublished: true,
      })
        .limit(3)
        .select('title slug summary coverImage readTime publishedAt');

      return res.json({ success: true, article, relatedArticles });
    }

    const list = getJsonData('blog');
    const article = list.find((a) => a.slug === req.params.slug && a.isPublished !== false);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }
    const relatedArticles = list
      .filter((a) => a.category === article.category && a.slug !== article.slug && a.isPublished !== false)
      .slice(0, 3);
    res.json({ success: true, article, relatedArticles });
  } catch (error) {
    next(error);
  }
};

export const getAllArticlesAdmin = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const articles = await BlogArticle.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: articles.length, articles });
    }
    const articles = getJsonData('blog');
    res.json({ success: true, count: articles.length, articles });
  } catch (error) {
    next(error);
  }
};

export const createArticle = async (req, res, next) => {
  try {
    const data = sanitize(req.body);
    if (!data.title || !data.title.trim()) {
      return res.status(400).json({ success: false, message: 'Article title is required.' });
    }
    data.slug = slugify(data.slug || data.title);

    if (isDbConnected()) {
      const existing = await BlogArticle.findOne({ slug: data.slug });
      if (existing) data.slug = `${data.slug}-${Date.now()}`;
      const article = await BlogArticle.create(data);
      return res.status(201).json({ success: true, message: 'Article created successfully.', article });
    }

    const list = getJsonData('blog');
    if (list.some((a) => a.slug === data.slug)) data.slug = `${data.slug}-${Date.now()}`;
    const article = {
      ...data,
      _id: 'b_' + Date.now(),
      tags: Array.isArray(data.tags) ? data.tags : [],
      isPublished: data.isPublished !== false,
      publishedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.unshift(article);
    saveJsonData('blog', list);
    res.status(201).json({ success: true, message: 'Article created successfully.', article });
  } catch (error) {
    next(error);
  }
};

export const updateArticle = async (req, res, next) => {
  try {
    const updates = sanitize(req.body);

    if (isDbConnected()) {
      const article = await BlogArticle.findByIdAndUpdate(req.params.id, updates, {
        new: true,
        runValidators: true,
      });
      if (!article) {
        return res.status(404).json({ success: false, message: 'Article not found.' });
      }
      return res.json({ success: true, message: 'Article updated successfully.', article });
    }

    const list = getJsonData('blog');
    const idx = list.findIndex((a) => a._id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }
    list[idx] = { ...list[idx], ...updates, updatedAt: new Date().toISOString() };
    saveJsonData('blog', list);
    res.json({ success: true, message: 'Article updated successfully.', article: list[idx] });
  } catch (error) {
    next(error);
  }
};

export const deleteArticle = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const article = await BlogArticle.findByIdAndDelete(req.params.id);
      if (!article) {
        return res.status(404).json({ success: false, message: 'Article not found.' });
      }
      return res.json({ success: true, message: 'Article deleted successfully.' });
    }

    const list = getJsonData('blog');
    const filtered = list.filter((a) => a._id !== req.params.id);
    if (filtered.length === list.length) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }
    saveJsonData('blog', filtered);
    res.json({ success: true, message: 'Article deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
