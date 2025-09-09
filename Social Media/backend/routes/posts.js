import express from "express";
const router = express.Router();

let posts = [
  {
    id: 1,
    user: { id: 1, name: "Alice", profilePic: "/images/alice.png" },
    content: "Had a great day!",
    likes: 3,
    comments: [
      { id: 1, user: { id: 2, name: "Bob" }, text: "Nice post!" }
    ]
  },
  {
    id: 2,
    user: { id: 2, name: "Bob", profilePic: "/images/bob.png" },
    content: "Check out this cool video!",
    likes: 5,
    comments: []
  }
];

// Get all posts
router.get("/", (req, res) => res.json(posts));

// Create new post
router.post("/", (req, res) => {
  const newPost = {
    id: posts.length + 1,
    user: req.body.user,
    content: req.body.content,
    likes: 0,
    comments: []
  };
  posts.push(newPost);
  res.json(newPost);
});

// Update post
router.put("/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ msg: "Post not found" });

  if (req.body.content) post.content = req.body.content;
  res.json(post);
});

// Delete post
router.delete("/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.json({ msg: "Post deleted" });
});

export default router;
