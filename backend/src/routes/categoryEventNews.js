const express = require("express");
const router = express.Router();
const {
  getCategoryEventNews,
} = require("../controllers/categoryEventNewsController");
const { validateHttpMethod } = require("../middlewares/auth");

router.get(
  "/:category/article",
  validateHttpMethod(["get"]),
  getCategoryEventNews
);

module.exports = router;
