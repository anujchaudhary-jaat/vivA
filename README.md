# Secure Blogging Platform API

Complete backend for question 2: Secure Blogging Platform API with multi-user JWT authentication.

## Features

- MongoDB + Mongoose models for users, posts, comments, and refresh tokens
- Register user with bcrypt password hashing
- Login with JWT access token and refresh token
- Protected route middleware
- Create, update, and delete posts
- Admin can delete any user's post
- Add comments to posts
- Get all posts with comments
- Get trending posts based on comment count
- Prevent duplicate post titles
- Joi input validation
- Rate limiting
- Central error handling

## Setup

Create `.env` from `.env.example` and keep MongoDB running locally.

```bash
npm install
npm start
```

Default server URL:

```txt
http://localhost:8000
```

Default MongoDB URL:

```txt
mongodb://127.0.0.1:27017/secure-blog-api
```

## Routes

```txt
POST   /auth/register
POST   /auth/login
POST   /auth/refresh
POST   /auth/logout
GET    /posts
GET    /posts/trending
POST   /posts
PUT    /posts/:id
DELETE /posts/:id
POST   /posts/:id/comments
```

## Example Requests

Register:

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "secret123",
  "role": "admin"
}
```

Create post:

```json
{
  "title": "First Blog",
  "content": "This is a secure blogging API post.",
  "tags": ["node", "api"]
}
```

Use this header for protected routes:

```txt
Authorization: Bearer <accessToken>
```
