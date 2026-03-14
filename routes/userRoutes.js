const express = require("express")
const router = express.Router()

const User = require("../models/User")


// GET ALL USERS

router.get("/", async(req,res)=>{

try{

const users = await User.find().select("-password")

res.json(users)

}catch(err){

res.status(500).json(err)

}

})


// SEARCH BY SKILL

router.get("/skill/:skill", async(req,res)=>{

try{

const users = await User.find({
skill:req.params.skill
}).select("-password")

res.json(users)

}catch(err){

res.status(500).json(err)

}

})

module.exports = router