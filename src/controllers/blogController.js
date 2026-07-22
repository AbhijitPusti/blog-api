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

const getAllBlogs = async(req,res) => {
  try {
    const { term } = req.query;

    let filter = {};
    if(term){
      filter = {
        $or: [
          { title: { $regex: term, $options: 'i' } },
          { content: { $regex: term, $options: 'i' } },
          { category: { $regex: term, $options: 'i' } },
        ],
      };
    }

    const blogs = await Blog.find(filter);
    res.status(200).json(blogs);
  
  } catch(err){
    res.status(500).json({error:err.message});
  }
}

const getBlogById = async (req,res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if(!blog){
      return res.status(404).json({
        error: "Blog not found"
      });
    }

    res.status(200).json(blog);

  } catch(err){
    res.status(500).json({error:err.message});
  }
}

const updateBlog = async ( req,res ) => {
  try {
    const { title, content, category, tags } = req.body;

        if (!title || !content || !category) {
      return res.status(400).json({
        error: 'title, content, and category are all required for a full update',
      });
    }


    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, content, category, tags },
      { new: true , runValidators: true }
    );

    if(!updatedBlog){
      return res.status(404).json({
        error: "Blog not found"
      });
    }

    res.status(200).json(updatedBlog);
  } catch(err) {

    res.status(400).json({error:err.message});

  }
}

const deleteBlog = async ( req,res ) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

    if(!deletedBlog){
      return res.status(404).json({
        error:"Blog post not found"
      });
    }

    return res.status(204).send();
    
  } catch (error) {
    res.status(500).json({error: err.message})
  }
}


module.exports = {  
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog
};