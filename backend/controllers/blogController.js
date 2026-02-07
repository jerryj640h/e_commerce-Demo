const BlogPost = require('../models/BlogPost');

// @desc    Get all blog posts
// @route   GET /api/blog
// @access  Public
const getBlogPosts = async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.page) || 1;
    const category = req.query.category;
    const search = req.query.search;
    
    let query = { published: true };
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    const count = await BlogPost.countDocuments(query);
    const posts = await BlogPost.find(query)
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .limit(pageSize)
      .skip(pageSize * (page - 1));
    
    res.json({ posts, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single blog post by slug
// @route   GET /api/blog/:slug
// @access  Public
const getBlogPostBySlug = async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug })
      .populate('author', 'name')
      .populate('relatedProducts', 'name price image');
    
    if (post) {
      // Increment views
      post.views += 1;
      await post.save();
      
      res.json(post);
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create blog post
// @route   POST /api/blog
// @access  Private/Admin
const createBlogPost = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      category,
      tags,
      metaTitle,
      metaDescription,
      relatedProducts,
      published
    } = req.body;
    
    const post = await BlogPost.create({
      title,
      excerpt,
      content,
      author: req.user._id,
      category,
      tags,
      metaTitle,
      metaDescription,
      relatedProducts,
      published,
      featuredImage: req.file ? `/uploads/${req.file.filename}` : ''
    });
    
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update blog post
// @route   PUT /api/blog/:id
// @access  Private/Admin
const updateBlogPost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    
    if (post) {
      post.title = req.body.title || post.title;
      post.excerpt = req.body.excerpt || post.excerpt;
      post.content = req.body.content || post.content;
      post.category = req.body.category || post.category;
      post.tags = req.body.tags || post.tags;
      post.metaTitle = req.body.metaTitle || post.metaTitle;
      post.metaDescription = req.body.metaDescription || post.metaDescription;
      post.relatedProducts = req.body.relatedProducts || post.relatedProducts;
      post.published = req.body.published !== undefined ? req.body.published : post.published;
      
      if (req.file) {
        post.featuredImage = `/uploads/${req.file.filename}`;
      }
      
      const updatedPost = await post.save();
      res.json(updatedPost);
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete blog post
// @route   DELETE /api/blog/:id
// @access  Private/Admin
const deleteBlogPost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    
    if (post) {
      await post.deleteOne();
      res.json({ message: 'Blog post removed' });
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add comment to blog post
// @route   POST /api/blog/:id/comment
// @access  Private
const addBlogComment = async (req, res) => {
  try {
    const { comment } = req.body;
    const post = await BlogPost.findById(req.params.id);
    
    if (post) {
      const newComment = {
        user: req.user._id,
        name: req.user.name,
        comment
      };
      
      post.comments.push(newComment);
      await post.save();
      
      res.status(201).json({ message: 'Comment added' });
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBlogPosts,
  getBlogPostBySlug,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  addBlogComment
};
