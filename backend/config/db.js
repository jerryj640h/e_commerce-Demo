const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kitchen-appliance';
  try {
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    if (process.env.MONGODB_URI && /querySrv/i.test(error.message)) {
      console.error('DNS SRV lookup failed for mongodb+srv URI.');
      console.error('Possible causes: no internet access, DNS blocked, or Atlas network access not allowed from this IP.');
      console.error('To run locally, start a local MongoDB and/or set MONGODB_URI to a mongodb:// connection string.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;
