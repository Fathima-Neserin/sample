const mongoose = require("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connected");

    } catch (error) {
        console.log("DB error", error);

    }
}

module.exports = dbConnection;