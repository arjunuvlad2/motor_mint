const { redis, isRedisAvailable } = require('../config/redis');

// In-memory fallback when Redis is unavailable
const memory = new Map();
const memoryExpiry = new Map();

function memoryGet(key) {
  const exp = memoryExpiry.get(key);
  if (exp != null && Date.now() > exp) {
    memory.delete(key);
    memoryExpiry.delete(key);
    return null;
  }
  return memory.get(key) ?? null;
}

function memorySet(key, value, ttlSeconds = 0) {
  memory.set(key, value);
  if (ttlSeconds > 0) {
    memoryExpiry.set(key, Date.now() + ttlSeconds * 1000);
  } else {
    memoryExpiry.delete(key);
  }
}

function memoryDelete(key) {
  memory.delete(key);
  memoryExpiry.delete(key);
}

function memoryDeletePattern(pattern) {
  const prefix = pattern.replace(/\*$/, '');
  for (const key of memory.keys()) {
    if (key.startsWith(prefix)) {
      memory.delete(key);
      memoryExpiry.delete(key);
    }
  }
}

async function getCache(key) {
  if (isRedisAvailable()) {
    try {
      const raw = await redis.get(key);
      if (raw == null) return null;
      return JSON.parse(raw);
    } catch {
      return memoryGet(key);
    }
  }
  return memoryGet(key);
}

async function setCache(key, value, ttlSeconds = 0) {
  const serialized = JSON.stringify(value);
  if (isRedisAvailable()) {
    try {
      if (ttlSeconds > 0) {
        await redis.setex(key, ttlSeconds, serialized);
      } else {
        await redis.set(key, serialized);
      }
      return;
    } catch {
      // fallback to memory
    }
  }
  memorySet(key, value, ttlSeconds);
}

async function deleteCache(key) {
  if (isRedisAvailable()) {
    try {
      await redis.del(key);
      return;
    } catch {
      // fallback
    }
  }
  memoryDelete(key);
}

async function deleteCachePattern(pattern) {
  if (isRedisAvailable()) {
    try {
      const keys = await redis.keys(pattern);
      if (keys.length) await redis.del(...keys);
      return;
    } catch {
      // fallback
    }
  }
  memoryDeletePattern(pattern);
}

module.exports = {
  getCache,
  setCache,
  deleteCache,
  deleteCachePattern,
};
