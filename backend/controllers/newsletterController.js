const Newsletter = require('../models/Newsletter');

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter/subscribe
// @access  Public
const subscribe = async (req, res) => {
  try {
    const { email, name, interests, source } = req.body;
    
    // Check if already subscribed
    let subscriber = await Newsletter.findOne({ email });
    
    if (subscriber) {
      if (subscriber.subscribed) {
        return res.status(400).json({ message: 'Email already subscribed' });
      }
      
      // Resubscribe
      subscriber.subscribed = true;
      subscriber.subscribedAt = Date.now();
      subscriber.unsubscribedAt = null;
      subscriber.name = name || subscriber.name;
      subscriber.interests = interests || subscriber.interests;
      await subscriber.save();
      
      return res.json({ message: 'Successfully resubscribed to newsletter!' });
    }
    
    // New subscriber
    subscriber = await Newsletter.create({
      email,
      name,
      interests,
      source: source || 'Homepage'
    });
    
    res.status(201).json({ message: 'Successfully subscribed to newsletter!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unsubscribe from newsletter
// @route   POST /api/newsletter/unsubscribe
// @access  Public
const unsubscribe = async (req, res) => {
  try {
    const { email } = req.body;
    
    const subscriber = await Newsletter.findOne({ email });
    
    if (!subscriber) {
      return res.status(404).json({ message: 'Email not found' });
    }
    
    subscriber.subscribed = false;
    subscriber.unsubscribedAt = Date.now();
    await subscriber.save();
    
    res.json({ message: 'Successfully unsubscribed from newsletter' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all subscribers
// @route   GET /api/newsletter
// @access  Private/Admin
const getSubscribers = async (req, res) => {
  try {
    const subscribed = req.query.subscribed === 'false' ? false : true;
    const subscribers = await Newsletter.find({ subscribed }).sort({ subscribedAt: -1 });
    
    res.json({
      total: subscribers.length,
      subscribers
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete subscriber
// @route   DELETE /api/newsletter/:id
// @access  Private/Admin
const deleteSubscriber = async (req, res) => {
  try {
    const subscriber = await Newsletter.findById(req.params.id);
    
    if (subscriber) {
      await subscriber.deleteOne();
      res.json({ message: 'Subscriber removed' });
    } else {
      res.status(404).json({ message: 'Subscriber not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Export subscribers (CSV format)
// @route   GET /api/newsletter/export
// @access  Private/Admin
const exportSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find({ subscribed: true });
    
    // Create CSV
    let csv = 'Email,Name,Subscribed At,Interests\n';
    subscribers.forEach(sub => {
      csv += `${sub.email},"${sub.name}",${sub.subscribedAt},"${sub.interests.join(', ')}"\n`;
    });
    
    res.header('Content-Type', 'text/csv');
    res.header('Content-Disposition', 'attachment; filename=subscribers.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  subscribe,
  unsubscribe,
  getSubscribers,
  deleteSubscriber,
  exportSubscribers
};
