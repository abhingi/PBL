const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cookieParser = require('cookie-parser');
const methodOverride = require('method-override');
const { attachUser } = require('./middleware/auth');

const authRoutes = require('./routes/authRoutes');
const blogRoutes = require('./routes/blogRoutes');
const profileRoutes = require('./routes/profileRoutes');
const fitnessRoutes = require('./routes/fitnessRoutes');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride('_method'));
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use(attachUser);

app.use('/', authRoutes);
app.use('/blogs', blogRoutes);
app.use('/profile', profileRoutes);
app.use('/fitness', fitnessRoutes);

app.get('/', (req, res) => res.render('home', { user: req.user }));

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fitx';
mongoose.connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`Server on ${PORT}`));
}).catch((err) => console.error('Mongo connection error', err.message));
