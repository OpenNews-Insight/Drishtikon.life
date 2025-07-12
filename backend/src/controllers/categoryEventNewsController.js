const mongoose = require("mongoose");
const { getModelForCollection } = require("../db");
const NewsModel = getModelForCollection("google_news_events");

exports.getCategoryEventNews = async (req, res) => {
  try {
    const { category } = req.params;
    const {
      page = 1,
      page_size = 10,
      is_grouped_data = "false",
      group_data_size = 10,
    } = req.query;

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
    if (category.toLowerCase() !== "all") {
      countPipeline.push({ $match: { category: category } });
    }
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
        ? `${baseUrl}?page=${
            currentPage + 1
          }&page_size=${itemsPerPage}&is_grouped_data=${is_grouped_data}&group_data_size=${group_data_size}`
        : null;

    const prevPage =
      currentPage > 1
        ? `${baseUrl}?page=${
            currentPage - 1
          }&page_size=${itemsPerPage}&is_grouped_data=${is_grouped_data}&group_data_size=${group_data_size}`
        : null;

    // 4. Fetch grouped data independently if requested and category is "all"
    let groupedResults = null;
    if (is_grouped_data === "true" || is_grouped_data === true) {
      const groupPipeline = [
        // Only include docs where info exists, is not null, and is not empty
        {
          $match: {
            info: { $exists: true, $ne: null },
            $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
          },
        },
        { $sort: { last_updated: -1 } },
        {
          $group: {
            _id: "$category",
            items: {
              $firstN: { input: "$$ROOT", n: parseInt(group_data_size) },
            },
          },
        },
        {
          $project: {
            _id: 0,
            category: "$_id",
            items: { $slice: ["$items", parseInt(group_data_size)] },
          },
        },
      ];
      const groupedData = await NewsModel.aggregate(groupPipeline);

      groupedResults = groupedData.reduce((acc, group) => {
        acc[group.category] = group.items;
        return acc;
      }, {});
    }

    // 5. Build response
    const response = {
      count: totalCount,
      next: nextPage,
      previous: prevPage,
      results: newsEvents,
      ...(groupedResults && { groupedResult: groupedResults }),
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
      const article = await NewsModel.findOne({
        category,
        info: { $exists: true, $ne: null },
        $expr: { $gt: [{ $size: { $objectToArray: "$info" } }, 0] },
      })
        .sort({ last_updated: -1 })
        .lean();
      return { category, article };
    });

    const results = await Promise.all(featuredPromises);

    const grouped = results.reduce((acc, { category, article }) => {
      if (article) {
        acc[category] = [article];
      }
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: grouped,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching featured news:", error);
    res.status(500).json({
      success: false,
      error: error.message,
      data: {},
    });
  }
};
