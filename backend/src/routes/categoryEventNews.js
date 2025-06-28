const express = require("express");
const router = express.Router();
const {
  getCategoryEventNews,
  getNewsArticleById,
} = require("../controllers/categoryEventNewsController");
const { validateHttpMethod } = require("../middlewares/auth");

router.get(
  "/:category/article",
  validateHttpMethod(["get"]),
  getCategoryEventNews
);

router.get("/article/:id", validateHttpMethod(["get"]), getNewsArticleById);

module.exports = router;
