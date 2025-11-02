import { readDb, writeDb, generateId } from '../utils/jsonDb.js';

// Get all posts
export const getPosts = async (req, res) => {
  try {
    const db = await readDb();
    const posts = db.posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single post
export const getPost = async (req, res) => {
  try {
    const db = await readDb();
    const post = db.posts.find(p => p._id === req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create post
export const createPost = async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const db = await readDb();
    
    const newPost = {
      _id: generateId(),
      title,
      content,
      author: author || 'Anonymous',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    db.posts.push(newPost);
    const success = await writeDb(db);
    
    if (!success) {
      return res.status(500).json({ message: 'Failed to save post' });
    }
    
    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update post
export const updatePost = async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const db = await readDb();
    
    const postIndex = db.posts.findIndex(p => p._id === req.params.id);
    
    if (postIndex === -1) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    const updatedPost = {
      ...db.posts[postIndex],
      title,
      content,
      author: author || db.posts[postIndex].author,
      updatedAt: new Date().toISOString()
    };
    
    db.posts[postIndex] = updatedPost;
    const success = await writeDb(db);
    
    if (!success) {
      return res.status(500).json({ message: 'Failed to update post' });
    }
    
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete post
export const deletePost = async (req, res) => {
  try {
    const db = await readDb();
    
    const postIndex = db.posts.findIndex(p => p._id === req.params.id);
    
    if (postIndex === -1) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    const deletedPost = db.posts.splice(postIndex, 1)[0];
    const success = await writeDb(db);
    
    if (!success) {
      return res.status(500).json({ message: 'Failed to delete post' });
    }
    
    res.status(200).json({ message: 'Post deleted successfully', post: deletedPost });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

