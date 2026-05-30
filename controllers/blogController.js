const Blog = require('../models/Blog');
const Comment = require('../models/Comment');

exports.list = async (req, res) => {
  const blogs = await Blog.find().populate('user').sort({ createdAt: -1 });
  res.render('blogs/index', { blogs, user: req.user });
};
exports.newForm = (req, res) => res.render('blogs/new', { user: req.user });
exports.create = async (req, res) => {
  const { title, content } = req.body;
  await Blog.create({ title, content, user: req.user.id, image: req.file ? `/public/uploads/${req.file.filename}` : null });
  res.redirect('/blogs');
};
exports.show = async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('user');
  const comments = await Comment.find({ blog: blog._id }).populate('user').sort({ createdAt: 1 });
  res.render('blogs/show', { blog, comments, user: req.user });
};
exports.delete = async (req, res) => { await Blog.findByIdAndDelete(req.params.id); res.redirect('/blogs'); };
exports.comment = async (req, res) => { await Comment.create({ text: req.body.text, blog: req.params.id, user: req.user.id }); res.redirect(`/blogs/${req.params.id}`); };
