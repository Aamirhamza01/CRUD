const express = require('express');
const jwt = require('jsonwebtoken');
const { authMiddleware }=require("./middelware");

const app=express();
app.use(express.json());

let USERS_ID=1;
let ORGANIZATION_ID=1;
let BOARD_ID=1;
let ISSUES_ID=1;


const USERS=[];
const ORGANIZATION=[];
const BOARDS =[];
const ISSUES=[];

app.post("/signup",(req,res)=>{
    const username=req.body.username;
    const password=req.body.password;

    const userExist=USERS.find(u=>u.username===username);
    if(userExist){
        res.status(403).json({
            message:"User with this username already exists"
        })
        return;
    }
    USERS.push({
        username:username,
        password:password,
        id: USERS_ID++
    })
    res.json({
        message:"You have signed up successfully"
    })
});

app.post("/signin",(req,res)=>{
    const username=req.boady.username;
    const password=req.boady.password;

    const userExists=USERS.find(u=>u.username===username && u.password===password);
    if(!userExists){
        res.status(403).json({
            message:"Incorrect credentials"
        })
    }
    const token = jwt.sign({
        userId:userExists.id
    },"Aamirhamza@2007");

    res.json({
        token
    })
});

app.post("/organization",authMiddleware,(req,res)=>{
    const userId =req.userId;
    ORGANIZATION.push({
        id:ORGANIZATION_ID++,
        title:req.body.title,
        description:req.body.description,
        admin:userId,
        members:[2]
    })

    res.json({
        message:"Org Created",
        id:ORGANIZATION_ID-1
    })
});

app.post("/add-member-to-organization",authMiddleware,(req,res)=>{
    const userId=req.userId;
    const organizationId=req.body.organizationId;
    const memberUsername=req.body.memberUsername;

    const organization=ORGANIZATION.find(org=>org.id === organizationId);

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message:"Either this org exist or you are not exist"
        })
        return;
    }
    const memberUser=USERS.find(u=>u.username===memberUsername);
    if(!memberUser){
        res.status(411).json({
            message:"No User with this username exists in our db"
        })
        return;
    }
    organization.members.push(memberUser.id);

    res.json({
        message:"New member added"
    })
});

app.post("/board",(req,res)=>{

});

app.post("/issue",(req,res)=>{

});

app.get("/boards",(req,res)=>{

});

app.get("/issues",(req,res)=>{

});

app.get("/issues",(req,res)=>{

});

app.get("/members",(req,res)=>{

});

app.put("/issues",(req,res)=>{

});

app.delete("/members",authMiddleware,(req,res)=>{
       const userId=req.userId;
    const organizationId=req.body.organizationId;
    const memberUsername=req.body.memberUsername;

    const organization=ORGANIZATION.find(org=>org.id === organizationId);

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message:"Either this org exist or you are not exist"
        })
        return;
    }
    const memberUser=USERS.find(u=>u.username===memberUsername);
    if(!memberUser){
        res.status(411).json({
            message:"No User with this username exists in our db"
        })
        return;
    }
    organization.members=organization.members.filter(user => user.id !==memberUser.id);

    res.json({
        message:"New member added"
    })
});

app.listen(3000);
