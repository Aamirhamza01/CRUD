const dns = require("node:dns");
const mongoose = require("mongoose");

// DNS FIX
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// MongoDB Connection
const MONGO_URI =
    "mongodb+srv://Aamir:6OnL5L4IBCaM9EK8@cluster0.qblbfbj.mongodb.net/trello-app"

mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 15000
})
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
});

// User Schema
const userSchema = new mongoose.Schema({
    username: String,
    password: String
});

// Organization Schema
const organizationSchema = new mongoose.Schema({
    title: String,
    description: String,
    admin: mongoose.Schema.Types.ObjectId,
    members: [mongoose.Schema.Types.ObjectId]
});

// Models
const organizationModel = mongoose.model(
    "organization",
    organizationSchema
);

const userModel = mongoose.model(
    "users",
    userSchema
);

// Export Models
module.exports = {
    organizationModel,
    userModel
};
