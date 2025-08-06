const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  name: String,
  key: String,
  published_at: String,
  type: String
});

module.exports = mongoose.model('Video', videoSchema);
