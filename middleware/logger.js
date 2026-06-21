const fs = require("fs");
const path = require("path");

const logStream = fs.createWriteStream(
  path.join(__dirname, "../logs/access.log"),
  { flags: "a" }
);

const logger = (req, res, next) => {
  const now = new Date().toISOString();
  const log = `[${now}] ${req.method} ${req.url}\n`;
  logStream.write(log);
  console.log(`📌 ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
