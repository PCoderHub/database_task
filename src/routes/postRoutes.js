const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

// Route to get all posts
router.get("/getPosts", postController.getPosts);

// Route to add a post
router.post("/addPosts", postController.addPost);

// Route to delete a post
router.delete("/delPosts/:id", postController.deletePost);

// Route to update a post
router.patch("/post/:id", postController.updatePost);

module.exports = router;
