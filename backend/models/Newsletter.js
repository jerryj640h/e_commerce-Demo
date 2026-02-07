const mongoose = require('mongoose');

const newsletterSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please add a valid email']
  },
  name: {
    type: String,
    default: ''
  },
  subscribed: {
    type: Boolean,
    default: true
  },
  subscribedAt: {
    type: Date,
    default: Date.now
  },
  unsubscribedAt: {
    type: Date
  },
  interests: [{
    type: String,
    enum: ['Blenders', 'Coffee Makers', 'Toasters', 'Microwaves', 'Air Fryers', 'Recipes', 'Tips']
  }],
  source: {
    type: String,
    enum: ['Homepage', 'Checkout', 'Blog', 'Footer', 'Popup', 'Manual'],
    default: 'Homepage'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Newsletter', newsletterSchema);
