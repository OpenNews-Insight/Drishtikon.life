const mongoose = require("mongoose");
const { getModelForCollection } = require("../db");
const NewsModel = getModelForCollection("google_news_events");

exports.getCategoryEventNews = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, page_size = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(page_size);
    const nextDate = new Date("2025-07-06T00:00:00.000Z");

    const baseMatch = {
      category: category,
      "info.bias_summary": { $exists: true, $ne: null },
      $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
      last_updated: { $lt: nextDate },
    };

    const pipeline = [
      { $match: baseMatch },

      {
        $sort: {
          last_updated: -1,
          "info.bias_summary": -1,
          "info.total_sources": -1,
        },
      },
      { $skip: skip },
      { $limit: parseInt(page_size) },
    ];

    const paginatedResults = await NewsModel.aggregate(pipeline);

    const totalCount = await NewsModel.countDocuments(baseMatch);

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

    // Build response
    const response = {
      count: totalCount,
      next: nextPage,
      previous: prevPage,
      results: paginatedResults,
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
    const nextDate = new Date("2025-07-05T00:00:00.000Z");

    const featuredPromises = categories.map(async (category) => {
      // Find the latest article with a bias summary
      const latestArticle = await NewsModel.findOne({
        category,
        "info.bias_summary": { $exists: true, $ne: null },
        $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
        last_updated: { $lt: nextDate },
      })
        .sort()
        .lean();

      return { category, article: latestArticle || null };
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
    res.status(500).json({
      success: false,
      error: error.message,
      results: {},
    });
  }
};
