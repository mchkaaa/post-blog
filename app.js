const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const postRoutes = require('./routes/postRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware для обробки даних з HTML-форм та PUT/DELETE запитів
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Головна сторінка
app.get('/', (req, res) => {
  res.render('index', { title: 'Головна' });
});

// Підключення маршрутів блогу
app.use(postRoutes);

// Обробка 404
app.use((req, res) => {
  res.status(404).send('<h1>404 - Сторінку не знайдено</h1><a href="/">На головну</a>');
});

app.listen(PORT, () => {
  console.log(`Server has been started on PORT ${PORT}...`);
});