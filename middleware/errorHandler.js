const fs = require("fs");
const path = require("path");

const logStream = fs.createWriteStream(
  path.join(__dirname, "../logs/error.log"),
  { flags: "a" }
);

// 404 handler
const notFound = (req, res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

// Global error handler
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  const now = new Date().toISOString();
  logStream.write(`[${now}] ${status} - ${message}\n`);

  console.error(`❌ Error ${status}: ${message}`);

  res.status(status).render("error.ejs", { status, message });
};

module.exports = { notFound, errorHandler };
