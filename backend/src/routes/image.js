const express = require("express");
const router = express.Router();
const { getImageProxy } = require("../controllers/imageController");
const { validateHttpMethod } = require("../middlewares/auth");

router.get("/image-proxy", validateHttpMethod(["get"]), getImageProxy);

module.exports = router;
