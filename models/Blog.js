const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [5, 'Title must be at least 5 characters long'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [20, 'Content must be at least 20 characters long']
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    match: [/^[A-Za-z\s]+$/, 'Author name can only contain letters and spaces']
  },
  category: {
    type: String,
    enum: {
      values: ['tech', 'lifestyle', 'education', 'travel'],
      message: 'Category must be one of: tech, lifestyle, education, travel'
    },
    default: 'tech'
  },
  views: {
    type: Number,
    default: 0,
    min: [0, 'Views cannot be negative']
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    required: function() {
      return this.isPublished;
    },
    validate: {
      validator: function(value) {
        // If isPublished is true, publishedAt must be provided
        return !this.isPublished || value != null;
      },
      message: 'Published date is required when blog is published'
    }
  }
}, {
  timestamps: true,
  versionKey: false
});

// Custom validator to ensure publishedAt is set when isPublished is true
blogSchema.pre('save', function(next) {
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);