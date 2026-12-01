# Lab 8 - Mini Twitter API

## How to run
1. Install Node.js (https://nodejs.org), check with `node --version`
2. Open a terminal in this folder
3. `npm install`
4. `node server.js`
5. Test with Postman on `http://localhost:3000`

## Endpoints

| What it does         | Method | URL                   | Body (JSON)                         |
|----------------------|--------|-----------------------|-------------------------------------|
| Upload a post        | POST   | /posts                | `{"name": "...", "content": "..."}`  |
| Read all posts       | GET    | /posts                | none                                |
| Read one post        | GET    | /posts/:id            | none                                |
| Edit a post          | PUT    | /posts/:id            | `{"name": "...", "content": "..."}`  |
| Delete a post        | DELETE | /posts/:id            | none                                |
| Add a comment        | POST   | /posts/:id/comments   | `{"comment": "..."}`                 |
| Read post comments   | GET    | /posts/:id/comments   | none                                |

## Status codes I used
- 200 OK -> normal success (default, express sends it automatically)
- 201 Created -> after creating a post or a comment
- 204 No Content -> after deleting (nothing to send back)
- 404 Not Found -> the post id doesn't exist

## Things to know for the discussion
- **express.json()** is middleware. It runs before every route and turns the JSON body into a JS object so I can use `req.body`.
- **req.params.id** reads the `:id` from the URL (path parameter).
- **req.body** is the data sent in the request body (used in POST and PUT). GET requests don't have a body.
- **res.json(obj)** turns a JS object into JSON and sends it. **res.send(text)** sends text.
- **Storage:** `posts` is an array. Each post is an object that has its own `comments` array inside it. Data is lost when the server restarts because it's only in memory (no database yet).
- **ids:** I keep a counter (`nextPostId`) and increase it after every new post, so every post gets a unique id.
- **findPost:** uses `posts.find(...)` to get the post with the same id. I used `==` not `===` because the id from the URL is a string and the stored id is a number.
- **Delete:** `findIndex` gets the position of the post, then `splice(index, 1)` removes it from the array.
- **return res.status(404)...**: the `return` stops the function so it doesn't continue after sending the error.
- **Field names:** I used `name` for the post title and `comment` for the comment text because that's what the class frontend repo (github.com/mina58/lab-8-web) sends, so the server matches the API design from Lab 7.
