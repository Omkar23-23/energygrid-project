const RateLimiter = require("./rateLimiter");
const { aggregate } = require("./aggregator");
const config = require("./config");

(async () => {
  try {
    const limiter = new RateLimiter(config.RATE_LIMIT_MS);
    const data = await aggregate(limiter);

    console.log("✅ Aggregation completed");
    console.log("Total devices fetched:", data.length);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
})();
