const Post = require('../models/postModel');

const getPosts = (req, res) => {
  const posts = Post.findAll();
  res.render('posts', { title: 'Усі пости', posts });
};

const getAddPost = (req, res) => {
  res.render('add-post', { title: 'Створити пост' });
};

const addPost = (req, res) => {
  const { title, description, author } = req.body;
  if (!title || !description || !author) {
    return res.status(400).send('Усі поля обовʼязкові!');
  }
  Post.create({ title, description, author });
  res.redirect('/posts');
};

const getEditPost = (req, res) => {
  const post = Post.findById(req.params.id);
  if (!post) {
    return res.status(404).send('Пост не знайдено');
  }
  res.render('edit-post', { title: 'Редагувати пост', post });
};

const editPost = (req, res) => {
  const { title, description, author } = req.body;
  Post.update(req.params.id, { title, description, author });
  res.redirect('/posts');
};

const deletePost = (req, res) => {
  Post.delete(req.params.id);
  res.redirect('/posts');
};

module.exports = {
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  editPost,
  deletePost,
};