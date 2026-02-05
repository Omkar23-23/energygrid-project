const config = require("./config");
const { fetchBatch } = require("./apiClient");

function generateSerialNumbers() {
  return Array.from({ length: 500 }, (_, i) =>
    `SN-${String(i).padStart(3, "0")}`
  );
}

function chunk(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

async function aggregate(rateLimiter) {
  const serials = generateSerialNumbers();
  const batches = chunk(serials, config.BATCH_SIZE);

  const result = [];

  for (const batch of batches) {
    const response = await fetchBatch(batch, rateLimiter);
    result.push(...response.data);
  }

  return result;
}

module.exports = { aggregate };
