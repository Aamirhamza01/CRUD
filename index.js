
const express = require('express');
const jwt = require('jsonwebtoken');
const { authMiddleware } = require("./middelware");
const { userModel, organizationModel } = require("./model");

const app = express();
app.use(express.json());

let BOARD_ID = 1;
let ISSUES_ID = 1;

const BOARDS = [];
const ISSUES = [];

// SIGNUP
app.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExist = await userModel.findOne({
        username: username
    });

    if (userExist) {
        res.status(403).json({
            message: "User with this username already exists"
        });
        return;
    }

    const newUser = await userModel.create({
        username: username,
        password: password
    });

    res.json({
        id: newUser._id,
        message: "You have signed up successfully"
    });
});

// SIGNIN
app.post("/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username: username,
        password: password
    });

    if (!userExists) {
        res.status(403).json({
            message: "Incorrect credentials"
        });
        return;
    }

    const token = jwt.sign({
        userId: userExists._id
    }, "Aamirhamza@2007");

    res.json({
        token
    });
});

// CREATE ORGANIZATION
app.post("/organization", authMiddleware, async (req, res) => {
    const userId = req.userId;

    const newOrganization = await organizationModel.create({
        title: req.body.title,
        description: req.body.description,
        admin: userId,
        members: [userId]
    });

    res.json({
        message: "Org Created",
        id: newOrganization._id
    });
});

// ADD MEMBER TO ORGANIZATION
app.post("/add-member-to-organization", authMiddleware, async (req, res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUsername = req.body.memberUsername;

    const organization = await organizationModel.findById(organizationId);

    if (!organization || organization.admin.toString() !== userId.toString()) {
        res.status(411).json({
            message: "Either this org does not exist or you are not its admin"
        });
        return;
    }

    const memberUser = await userModel.findOne({
        username: memberUsername
    });

    if (!memberUser) {
        res.status(411).json({
            message: "No User with this username exists in our db"
        });
        return;
    }

    organization.members.push(memberUser._id);
    await organization.save();

    res.json({
        message: "New member added"
    });
});

// CREATE BOARD
app.post("/board", (req, res) => {

});

// CREATE ISSUE
app.post("/issue", (req, res) => {

});

// GET BOARDS
app.get("/boards", (req, res) => {

});

// GET ISSUES
app.get("/issues", (req, res) => {

});

// GET MEMBERS
app.get("/members", (req, res) => {

});

// UPDATE ISSUE
app.put("/issues", (req, res) => {

});

// REMOVE MEMBER
app.delete("/members", authMiddleware, async (req, res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUsername = req.body.memberUsername;

    const organization = await organizationModel.findById(organizationId);

    if (!organization || organization.admin.toString() !== userId.toString()) {
        res.status(411).json({
            message: "Either this org does not exist or you are not its admin"
        });
        return;
    }

    const memberUser = await userModel.findOne({
        username: memberUsername
    });

    if (!memberUser) {
        res.status(411).json({
            message: "No User with this username exists in our db"
        });
        return;
    }

    organization.members = organization.members.filter(
        user => user.toString() !== memberUser._id.toString()
    );

    await organization.save();

    res.json({
        message: "Member removed successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
