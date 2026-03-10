const mongoose = require("mongoose");
// const logger = require('../logger/api.logger');

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/parking_system");
    console.log("DB Connected Successfully...");
  } catch (error) {
    console.log(error);
    console.log("Error In Connection, Please Retry");
  }
};

module.exports = {
  connectDB,
};
