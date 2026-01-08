const Users = require("../models/user.model");
const bcrypt = require("bcrypt"); // You'll need to install this: npm install bcrypt

exports.register = async (req, res) => {
    try {
        const { firstName, lastName, userName, password } = req.body;
        
        // Validate all fields
        if (!firstName || !lastName || !userName || !password) {
            return res.status(400).json({ message: "All Fields are required" });
        }

        // Check if user already exists
        const existingUser = await Users.findOne({ userName });
        if (existingUser) {
            return res.status(409).json({ message: "Username already exists" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = await Users.create({
            firstName,
            lastName,
            userName,
            password: hashedPassword
        });

        // Don't send password in response
        const userResponse = {
            _id: newUser._id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            userName: newUser.userName
        };

        res.status(201).json({ 
            message: "New user registered successfully", 
            user: userResponse 
        });

    } catch (error) {
        console.log(`Internal Server Error: ${error}`);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { userName, password } = req.body;

        // Validate input
        if (!userName || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        // Find user (use findOne, not find)
        const user = await Users.findOne({ userName });
        
        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Don't send password in response
        const userResponse = {
            _id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            userName: user.userName
        };

        res.status(200).json({ 
            message: "Login successful", 
            user: userResponse 
        });

    } catch (error) {
        console.log(`Internal Server Error: ${error}`);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};