const Blog = require('../models/Blog');
const Comment = require('../models/Comment');
const User = require('../models/User');

exports.dashboard = async (req, res) => {
  const [blogs, comments, userDoc] = await Promise.all([
    Blog.countDocuments({ user: req.user.id }),
    Comment.countDocuments({ user: req.user.id }),
    User.findById(req.user.id)
  ]);
  const myBlogs = await Blog.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.render('profile/dashboard', { blogs, comments, streak: userDoc?.fitnessStreak || 0, myBlogs, user: req.user });
};
