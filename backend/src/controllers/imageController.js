// src/controllers/imageController.js
const axios = require("axios");

exports.getImageProxy = async (req, res) => {
  const { url } = req.query;
  if (!url) {
    return res.status(400).send("Missing url");
  }

  try {
    // Fetch the image as an ArrayBuffer
    const response = await axios.get(url, { responseType: "arraybuffer" });

    // Grab content‐type from headers (e.g. image/svg+xml)
    const contentType =
      response.headers["content-type"] || "application/octet-stream";

    // Set CORS + content headers
    res.setHeader("Content-Type", contentType);
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Send back the raw bytes
    return res.send(Buffer.from(response.data));
  } catch (err) {
    console.error("image-proxy error:", err.message);

    // If upstream responded with 4xx/5xx, forward that status
    if (err.response) {
      return res.status(err.response.status).send(err.response.statusText);
    }

    // Otherwise it was a network or other error
    return res.status(502).send("Bad gateway");
  }
};
