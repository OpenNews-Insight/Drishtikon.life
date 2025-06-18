const { getModelForCollection } = require("../db");

exports.getCategoryEventNews = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const NewsModel = getModelForCollection("google_news_events");
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build aggregation pipeline
    const pipeline = [];

    // Match stage - filter by category if not 'all'
    if (category.toLowerCase() !== "all") {
      pipeline.push({ $match: { category: category } });
    }

    // Sort by latest date
    pipeline.push({ $sort: { last_updated: -1 } });

    // Add pagination
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: parseInt(limit) });

    // Execute aggregation
    const newsEvents = await NewsModel.aggregate(pipeline);

    // Get total count
    const countPipeline = [...pipeline.slice(0, -2)]; // Remove skip and limit
    countPipeline.push({ $count: "total" });
    const countResult = await NewsModel.aggregate(countPipeline);
    const totalCount = countResult.length > 0 ? countResult[0].total : 0;

    // Group by category for additional structure
    const groupedNews = newsEvents.reduce((acc, event) => {
      if (!acc[event.category]) {
        acc[event.category] = [];
      }
      acc[event.category].push(event);
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: {
        results: newsEvents,
        grouped: groupedNews,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(totalCount / parseInt(limit)),
          totalItems: totalCount,
          itemsPerPage: parseInt(limit),
          hasNextPage: skip + newsEvents.length < totalCount,
          hasPrevPage: parseInt(page) > 1,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching category news:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch news events",
      error: error.message,
    });
  }
};
