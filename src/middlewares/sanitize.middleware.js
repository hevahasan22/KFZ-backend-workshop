import ApiError from "../utils/ApiError.js";

const htmlTagPattern = /<[^>]*>/;

const containsHtml = (value) => {
  if (typeof value === "string") {
    return htmlTagPattern.test(value);
  }

  if (Array.isArray(value)) {
    return value.some(containsHtml);
  }

  if (value && typeof value === "object") {
    return Object.values(value).some(containsHtml);
  }

  return false;
};

const sanitizeValue = (value) => {
  if (typeof value === "string") {
    return value.trim();
  }

  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }

  if (value && typeof value === "object") {
    for (const [key, val] of Object.entries(value)) {
      value[key] = sanitizeValue(val);
    }
    return value;
  }

  return value;
};

const sanitizeBody = (req, res, next) => {
  if (
    (req.body && containsHtml(req.body)) ||
    (req.query && containsHtml(req.query)) ||
    (req.params && containsHtml(req.params))
  ) {
    return next(new ApiError(400, "Input must not contain HTML tags"));
  }

  req.body = sanitizeValue(req.body || {});

  if (req.query) {
    sanitizeValue(req.query);
  }

  if (req.params) {
    sanitizeValue(req.params);
  }

  next();
};

export default sanitizeBody;
