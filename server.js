const express = require("express");
const app = express();
app.use(express.json());


const posts = [];
let nextPostId = 1;
let nextCommentId = 1;


function findPost(id) {
    return posts.find((post) => post.id == id);
}


app.post("/posts", (req, res) => {
    
    const post = {
        id: nextPostId,
        name: req.body["name"],
        content: req.body["content"],
        comments: []
    };
    nextPostId++;

    posts.push(post);
    console.log(`Added post ${JSON.stringify(post)}`);
    res.status(201).json(post);
});


app.get("/posts", (req, res) => {
    res.json(posts);
});


app.get("/posts/:id", (req, res) => {
    const post = findPost(req.params.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post);
});


app.put("/posts/:id", (req, res) => {
    const post = findPost(req.params.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }

    
    if (req.body["name"] !== undefined) {
        post.name = req.body["name"];
    }
    if (req.body["content"] !== undefined) {
        post.content = req.body["content"];
    }

    console.log(`Edited post ${JSON.stringify(post)}`);
    res.json(post);
});


app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex((post) => post.id == req.params.id);
    if (index === -1) {
        return res.status(404).send("Post not found");
    }

    posts.splice(index, 1);
    console.log(`Deleted post ${req.params.id}`);
    res.status(204).end();
});


app.post("/posts/:id/comments", (req, res) => {
    const post = findPost(req.params.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }

    const comment = {
        id: nextCommentId,
        comment: req.body["comment"]
    };
    nextCommentId++;

    post.comments.push(comment);
    console.log(`Added comment to post ${post.id}: ${JSON.stringify(comment)}`);
    res.status(201).json(comment);
});


app.get("/posts/:id/comments", (req, res) => {
    const post = findPost(req.params.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post.comments);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
