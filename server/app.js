const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const app = express();

app.use(express.json());

app.use("/api/user", userRoutes);

const PORT = process.env.PORT;

app.listen(PORT, async() => {
    try {
       await console.log(`Server is listening on ${PORT}`);
       await connectDB();

    } catch (error) {
        console.log("Server Error", error);

    }

})