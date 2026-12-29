# Route Academy — Assignment 5 (Sequelize & MySQL)

A Node.js, Express, and Sequelize REST API backed by MySQL with `Users`, `Posts`, and `Comments` models, validations, hooks, soft deletes, an exported Postman collection, and the LeetCode bonus solution.

## Folder Structure

```text
assignment-5/
├── src/
│   ├── DB/
│   │   ├── connection.js
│   │   └── models/
│   │       ├── user.model.js
│   │       ├── post.model.js
│   │       ├── comment.model.js
│   │       └── index.js
│   ├── modules/
│   │   ├── users/
│   │   │   ├── user.controller.js
│   │   │   └── user.service.js
│   │   ├── posts/
│   │   │   ├── post.controller.js
│   │   │   └── post.service.js
│   │   └── comments/
│   │       ├── comment.controller.js
│   │       └── comment.service.js
│   ├── app.controller.js
│   └── index.js
├── bonus.js
├── postman_collection.json
├── .env.example
└── package.json
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```
   *(On Windows PowerShell if scripts are restricted, run `npm.cmd install`.)*

2. **Create the MySQL database**
   ```sql
   CREATE DATABASE assignment5;
   ```

3. **Configure environment variables**
   Update `.env` (copied from `.env.example`) with your MySQL credentials:
   ```env
   PORT=3000
   DB_NAME=assignment5
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_HOST=localhost
   DB_PORT=3306
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   For auto-reload during development:
   ```bash
   npm run dev
   ```

5. **Import Postman Collection**
   Import `postman_collection.json` into Postman. It defines a `baseUrl` variable set to `http://localhost:3000` and includes all 14 endpoints grouped into `Users`, `Posts`, and `Comments`.

## Endpoints

### Users (mounted on both `/users` and `/user`)
| Method | Path | Description |
|---|---|---|
| `POST` | `/users/signup` | Create a user via `build()` + `save()` with email uniqueness, validations, and `beforeCreate` hook |
| `PUT` | `/users/:id` | Create or update a user by PK with `{ validate: false }` |
| `GET` | `/users/by-email?email=...` | Find a user by email |
| `GET` | `/user/:id` | Retrieve a user by PK excluding `role` (and `password`) |

### Posts (`/posts`)
| Method | Path | Description |
|---|---|---|
| `POST` | `/posts` | Create a post via `new Post(...)` + `save()` |
| `DELETE` | `/posts/:postId` | Owner-only soft delete (`paranoid: true`) using `userId` in request body |
| `GET` | `/posts/details` | List posts (`id`, `title`) with `user` (`id`, `name`) and `comments` (`id`, `content`) |
| `GET` | `/posts/comment-count` | List posts with integer `commentCount` |

### Comments (`/comments`)
| Method | Path | Description |
|---|---|---|
| `POST` | `/comments` | Bulk create comments from `{ comments: [...] }` |
| `PATCH` | `/comments/:commentId` | Owner-only comment content update using `{ userId, content }` |
| `POST` | `/comments/find-or-create` | Find or create a comment by `postId`, `userId`, and `content` |
| `GET` | `/comments/search?word=...` | Search comments with `findAndCountAll` and `Op.like` |
| `GET` | `/comments/newest/:postId` | Get the 3 newest comments for a post |
| `GET` | `/comments/details/:id` | Get comment by PK with `user` (`id`, `name`, `email`) and `post` (`id`, `title`, `content`) |

## Bonus
- `bonus.js` contains the LeetCode #27 (*Remove Element*) solution.
