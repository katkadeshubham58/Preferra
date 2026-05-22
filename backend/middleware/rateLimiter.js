const requestLog = new Map();

const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS || 60 * 1000);
const MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 60);

function rateLimiter(req, res, next) {
  const ipAddress = req.ip || req.socket.remoteAddress || "unknown";
  const currentTime = Date.now();
  const entry = requestLog.get(ipAddress) || {
    count: 0,
    windowStart: currentTime,
  };

  if (currentTime - entry.windowStart > WINDOW_MS) {
    entry.count = 0;
    entry.windowStart = currentTime;
  }

  entry.count += 1;
  requestLog.set(ipAddress, entry);

  if (entry.count > MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      error: "Too many requests. Please try again later.",
    });
  }

  return next();
}

module.exports = rateLimiter;
