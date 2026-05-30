const mongoose = require('mongoose');
const { Schema } = mongoose;

const blogSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: String,
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  palette: { type: [String], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
