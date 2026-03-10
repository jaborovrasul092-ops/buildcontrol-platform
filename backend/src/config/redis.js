const Redis = require("ioredis");

let redis = null;
let hasLoggedError = false;

function connectRedis() {
  const redisEnabled = String(process.env.REDIS_ENABLED || "false") === "true";

  if (!redisEnabled) {
    console.log("Redis disabled (REDIS_ENABLED=false)");
    return null;
  }

  const redisUrl = process.env.REDIS_URL;

  if (!redisUrl) {
    console.warn("REDIS_URL is not configured, cache disabled");
    return null;
  }

  redis = new Redis(redisUrl, {
    maxRetriesPerRequest: 1,
    retryStrategy: (attempt) => {
      if (attempt > 5) {
        return null;
      }

      return attempt * 200;
    },
  });

  redis.on("connect", () => console.log("Redis connected"));
  redis.on("error", (err) => {
    if (!hasLoggedError) {
      console.warn("Redis error:", err.message);
      hasLoggedError = true;
    }
  });

  return redis;
}

function getRedisClient() {
  return redis;
}

module.exports = { connectRedis, getRedisClient };
