const Blog = require('../models/blog');

// Create a new blog post
const createBlog = async(req,res) => {
    try {
      const { title, content, category, tags } = req.body;

      const newBlog = new Blog({ title, content, category, tags });
      await newBlog.save();


      res.status(201).json(newBlog);

    } catch (err) { 
      res.status(400).json({ error: err.message });
    }
};

module.exports = {  
    createBlog
};