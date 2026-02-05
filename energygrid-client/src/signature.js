const crypto = require("crypto");

function generateSignature(path, token, timestamp) {
  return crypto
    .createHash("md5")
    .update(path + token + timestamp)
    .digest("hex");
}

module.exports = { generateSignature };