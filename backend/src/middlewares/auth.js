// Middleware to validate HTTP request type
exports.validateHttpMethod = (allowedMethods) => {
  return (req, res, next) => {
    if (!allowedMethods.includes(req.method?.toLowerCase())) {
      return res
        .status(405)
        .json({ message: `Method ${req.method} Not Allowed` });
    }
    next();
  };
};
