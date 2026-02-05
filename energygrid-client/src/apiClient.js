const fetch = require("node-fetch");
const config = require("./config");
const { generateSignature } = require("./signature");

async function fetchBatch(snList, rateLimiter) {
  return rateLimiter.enqueue(async () => {
    let attempt = 0;

    while (attempt < config.MAX_RETRIES) {
      try {
        const timestamp = Date.now().toString();
        const signature = generateSignature(
          config.BASE_PATH,
          config.TOKEN,
          timestamp
        );

        const response = await fetch(
          config.BASE_URL + config.BASE_PATH,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              signature,
              timestamp
            },
            body: JSON.stringify({ sn_list: snList })
          }
        );

        if (response.status === 429) {
          attempt++;
          await new Promise(r => setTimeout(r, 1000));
          continue;
        }

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
      } catch (err) {
        attempt++;
        if (attempt === config.MAX_RETRIES) throw err;
        await new Promise(r => setTimeout(r, 1000));
      }
    }
  });
}

module.exports = { fetchBatch };
