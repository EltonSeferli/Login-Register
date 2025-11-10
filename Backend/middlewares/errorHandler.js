const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Error in server";
  res.status(status).json({ success: false, message });
};
module.exports = errorHandler;
