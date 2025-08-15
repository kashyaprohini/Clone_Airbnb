const mongoose = require('mongoose');
const newdata = require('./data.js');
const Listing = require('../models/listing.js');

const MongoUrl = 'mongodb://127.0.0.1:27017/wanderlust';

async function main() {
    await mongoose.connect(MongoUrl);
    console.log("MongoDB connected");
}

main().catch(err => console.log("DB connection error:", err));

const initData = async () =>{
await Listing.deleteMany({});
await Listing.insertMany(newdata.data);
console.log("data saved to db");
}
initData();