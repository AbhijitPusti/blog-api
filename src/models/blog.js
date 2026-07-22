const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },      
    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true
    },
    tags: {
        type: [String],
        default: []
    },  
},
   {
    timestamps: true,
   }
);

module.exports = mongoose.model('Blog', blogSchema);