const express = require('express');
const router = express.Router();
const {
  getBlogPosts,
  getBlogPostBySlug,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  addBlogComment
} = require('../controllers/blogController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getBlogPosts).post(protect, admin, upload.single('featuredImage'), createBlogPost);
router.route('/:slug').get(getBlogPostBySlug);
router.route('/post/:id').put(protect, admin, upload.single('featuredImage'), updateBlogPost).delete(protect, admin, deleteBlogPost);
router.post('/:id/comment', protect, addBlogComment);

module.exports = router;
