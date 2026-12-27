// Simple in-memory rate limiter for auth endpoints: max attempts per IP per window.
const hits = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX = 20;
exports.authRateLimit = (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX) {
    return res.status(429).json({ message: 'Too many attempts. Please wait 15 minutes and try again.' });
  }
  list.push(now);
  hits.set(ip, list);
  next();
};
