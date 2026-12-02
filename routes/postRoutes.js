const express = require('express');
const router = express.Router();
const {
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  editPost,
  deletePost,
} = require('../controllers/postController');

router.get('/posts', getPosts);
router.get('/add-post', getAddPost);
router.post('/add-post', addPost);
router.get('/edit-post/:id', getEditPost);
router.put('/edit-post/:id', editPost);
router.delete('/posts/:id', deletePost);

module.exports = router;