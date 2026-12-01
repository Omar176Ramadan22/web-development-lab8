# Mini Twitter REST API — CSE343 Lab 8

A Node.js + Express backend for the mini-Twitter API designed in Lab 7.
Data is stored in JavaScript arrays and objects (in memory), so it resets when the server restarts.

## Running the server

```bash
npm install
node server.js
```

The server listens on `http://localhost:3000`.

## API Documentation

All request and response bodies are JSON. Send `Content-Type: application/json` with POST and PUT requests.

### Data model

**Post**
```json
{
  "id": 1,
  "name": "hello",
  "content": "first post",
  "comments": []
}
```

**Comment**
```json
{
  "id": 1,
  "comment": "nice post"
}
```

### Endpoints

| Method | Endpoint | Description | Request body | Success | Errors |
|--------|----------|-------------|--------------|---------|--------|
| POST | `/posts` | Upload a new post | `{ "name": string, "content": string }` | `201 Created` + the new post | — |
| GET | `/posts` | Read all posts | — | `200 OK` + array of posts | — |
| GET | `/posts/:id` | Read one post | — | `200 OK` + the post | `404 Post not found` |
| PUT | `/posts/:id` | Edit a post (only the fields sent are changed) | `{ "name"?: string, "content"?: string }` | `200 OK` + the updated post | `404 Post not found` |
| DELETE | `/posts/:id` | Delete a post | — | `204 No Content` | `404 Post not found` |
| POST | `/posts/:id/comments` | Add a comment to a post | `{ "comment": string }` | `201 Created` + the new comment | `404 Post not found` |
| GET | `/posts/:id/comments` | Read a post's comments | — | `200 OK` + array of comments | `404 Post not found` |

### Examples

**Create a post**
```http
POST /posts
Content-Type: application/json

{ "name": "hello", "content": "first post" }
```
Response `201 Created`
```json
{ "id": 1, "name": "hello", "content": "first post", "comments": [] }
```

**Edit a post**
```http
PUT /posts/1
Content-Type: application/json

{ "content": "edited" }
```
Response `200 OK`
```json
{ "id": 1, "name": "hello", "content": "edited", "comments": [] }
```

**Add a comment**
```http
POST /posts/1/comments
Content-Type: application/json

{ "comment": "nice post" }
```
Response `201 Created`
```json
{ "id": 1, "comment": "nice post" }
```

**Delete a post**
```http
DELETE /posts/1
```
Response `204 No Content` (empty body)

**Missing post**
```http
GET /posts/99
```
Response `404 Not Found`
```
Post not found
```
