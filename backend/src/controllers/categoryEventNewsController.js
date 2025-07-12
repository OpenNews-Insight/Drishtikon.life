const mongoose = require("mongoose");
const { getModelForCollection } = require("../db");
const NewsModel = getModelForCollection("google_news_events");

exports.getCategoryEventNews = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, page_size = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(page_size);

    // 1. Fetch paginated results
    const pipeline = [];
    if (category.toLowerCase() !== "all") {
      pipeline.push({ $match: { category: category } });
    }
    // Only include docs where info exists, is not null, and is not empty
    pipeline.push({
      $match: {
        info: { $exists: true, $ne: null },
        $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
      },
    });
    pipeline.push({ $sort: { last_updated: -1 } });
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: parseInt(page_size) });

    const newsEvents = await NewsModel.aggregate(pipeline);

    // 2. Get total count for pagination
    const countPipeline = [];
    countPipeline.push({ $match: { category: category } });
    countPipeline.push({
      $match: {
        info: { $exists: true, $ne: null },
      },
    });
    countPipeline.push({ $count: "total" });

    const countResult = await NewsModel.aggregate(countPipeline);
    const totalCount = countResult.length > 0 ? countResult[0].total : 0;

    // 3. Pagination URLs
    const baseUrl = `${req.protocol}://${req.get("host")}${req.baseUrl}${
      req.path
    }`;

    const currentPage = parseInt(page);
    const itemsPerPage = parseInt(page_size);
    const totalPages = Math.ceil(totalCount / itemsPerPage);

    const nextPage =
      currentPage < totalPages
        ? `${baseUrl}?page=${currentPage + 1}&page_size=${itemsPerPage}`
        : null;

    const prevPage =
      currentPage > 1
        ? `${baseUrl}?page=${currentPage - 1}&page_size=${itemsPerPage}`
        : null;

    // 5. Build response
    const response = {
      count: totalCount,
      next: nextPage,
      previous: prevPage,
      results: newsEvents,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error fetching category article:", error);
    res.status(500).json({
      count: 0,
      next: null,
      previous: null,
      results: [],
      error: error.message,
    });
  }
};

exports.getNewsArticleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        result: null,
        error: "No article ID provided in the request.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        result: null,
        error: "Invalid article ID format.",
      });
    }

    const articleId = new mongoose.Types.ObjectId(id);
    const article = await NewsModel.findOne({
      _id: articleId,
    });

    if (!article) {
      return res.status(404).json({
        result: null,
        error: "Article not found.",
      });
    }

    res.status(200).json({
      result: article,
    });
  } catch (error) {
    console.error("Error fetching article by ID:", error);
    res.status(500).json({
      result: null,
      error: error.message,
    });
  }
};

exports.getFeaturedNews = async (req, res) => {
  try {
    const categories = ["বাংলাদেশ", "বিশ্ব", "ব্যবসায়", "খেলাধূলা", "বিনোদন"];

    const featuredPromises = categories.map(async (category) => {
      // 1. Find the latest last_updated timestamp for this category
      const latestArticle = await NewsModel.findOne({
        category,
        "info.bias_summary": { $exists: true, $ne: null },
        $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
      })
        .sort({ last_updated: -1 })
        .lean();

      if (!latestArticle) return { category, article: null };

      const latestTimestamp = latestArticle.last_updated;

      // 2. Among articles with this timestamp, find the most popular
      const mostPopularArticle = await NewsModel.findOne({
        category,
        last_updated: latestTimestamp,
        "info.bias_summary": { $exists: true, $ne: null },
        $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
      })
        .sort({ "info.total_sources": -1 })
        .lean();

      return { category, article: mostPopularArticle || null };
    });

    const results = await Promise.all(featuredPromises);

    // Group results: each category has an array with a single article (or empty if none)
    const grouped = results.reduce((acc, { category, article }) => {
      acc[category] = article ? [article] : [];
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      results: grouped,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching featured news:", error);
    res.status(500).json({
      success: false,
      error: error.message,
      results: {},
    });
  }
};
