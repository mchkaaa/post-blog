# Post Blog

Вебзастосунок для створення, перегляду, редагування та видалення публікацій, розроблений у межах курсу ДВВС «Основи веб-розробки».

**Демо застосунку (Render):** https://post-blog-ymag.onrender.com

## Технології
- **Backend:** Node.js, Express.js
- **Frontend:** EJS, Bootstrap 5
- **Архітектура:** MVC (Models, Views, Controllers, Routes)
- **Збереження даних:** локальне JSON-сховище (`data/posts.json`)

## Функціонал
- Перегляд списку всіх постів (`GET /posts`)
- Створення нового поста з полями `title`, `description`, `author` (`GET /add-post`, `POST /add-post`)
- Редагування існуючого поста (`GET /edit-post/:id`, `PUT /edit-post/:id`)
- Видалення поста (`DELETE /posts/:id`)

## Інструкція із запуску

1. Клонуйте репозиторій та перейдіть у папку проєкту:
   git clone https://github.com/mchkaaa/post-blog.git
   cd post-blog

2. Встановіть необхідні залежності:
   npm install

3. Запустіть сервер:
   npm start

   Або у режимі розробки з автоматичним перезапуском (nodemon):
   npm run dev

4. Відкрийте застосунок у браузері за адресою:
   http://localhost:3000