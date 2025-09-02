const errorHandler = (error, req, res, next) => {
  if (error.name === 'MongoServerError' && error.code === 11000) {
    return res.status(400).json({ message: 'Email already exists' });
  }
  res.status(500).json({ message: 'Server error' });
};

module.exports = errorHandler;