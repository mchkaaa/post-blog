const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'posts.json');

// Перевірка наявності файлу бази даних
const ensureFileExists = () => {
  const dir = path.dirname(dataPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, '[]', 'utf-8');
  }
};

class Post {
  static findAll() {
    ensureFileExists();
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(rawData);
  }

  static findById(id) {
    const posts = this.findAll();
    return posts.find((post) => post.id === id);
  }

  static create({ title, description, author }) {
    const posts = this.findAll();
    const newPost = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      author: author.trim(),
      createdAt: new Date().toLocaleDateString('uk-UA'),
    };
    posts.unshift(newPost);
    fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2), 'utf-8');
    return newPost;
  }

  static update(id, { title, description, author }) {
    const posts = this.findAll();
    const index = posts.findIndex((post) => post.id === id);
    if (index === -1) return null;

    posts[index] = {
      ...posts[index],
      title: title.trim(),
      description: description.trim(),
      author: author.trim(),
    };
    fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2), 'utf-8');
    return posts[index];
  }

  static delete(id) {
    const posts = this.findAll();
    const filteredPosts = posts.filter((post) => post.id !== id);
    fs.writeFileSync(dataPath, JSON.stringify(filteredPosts, null, 2), 'utf-8');
  }
}

module.exports = Post;