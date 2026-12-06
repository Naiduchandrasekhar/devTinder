const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://naiduchandrasekhar10_db_user:BwjtkSkxfRAfPJXh@cluster0.oilrgsa.mongodb.net/");
}

module.exports = connectDB;