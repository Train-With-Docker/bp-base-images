const express = require("express");

const app = express();
const PORT = 3000;
const VERSION = "1.0.0";

app.get("/", (_req, res) => {
  res.json({
    app: "bp-base-images",
    version: VERSION,
    baseImage: process.env.BASE_IMAGE || "unknown",
  });
});

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    version: VERSION,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
