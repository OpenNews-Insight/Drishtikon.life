const express = require("express");
const router = express.Router();
const {
  getCategoryEventNews,
  getNewsArticleById,
  getFeaturedNews,
} = require("../controllers/categoryEventNewsController");
const dynamicCacheMiddleware = require("../middlewares/dynamicCache");
const { validateHttpMethod } = require("../middlewares/auth");


router.get("/featured-article", dynamicCacheMiddleware, getFeaturedNews);

router.get(
  "/:category/article",
  validateHttpMethod(["get"]),
  dynamicCacheMiddleware,
  getCategoryEventNews
);

router.get("/article/:id", validateHttpMethod(["get"]), getNewsArticleById);

module.exports = router;
