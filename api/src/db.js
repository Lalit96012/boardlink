const mongoose = require('mongoose');

const connectDb = (uri) => mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
const isDbReady = () => mongoose.connection.readyState === 1;
const disconnectDb = () => mongoose.disconnect();

module.exports = { connectDb, isDbReady, disconnectDb };
