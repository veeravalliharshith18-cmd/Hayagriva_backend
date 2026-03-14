const express = require("express")
const router = express.Router()

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const User = require("../models/User")


// REGISTER

router.post("/register", async(req,res)=>{

try{

const {name,email,password,skill,certificate} = req.body

if(!certificate){
return res.status(400).json({message:"Certification required"})
}

let user = await User.findOne({email})

if(user){
return res.status(400).json({message:"User already exists"})
}

const hashedPassword = await bcrypt.hash(password,10)

user = new User({
name,
email,
password:hashedPassword,
skill,
certificate,
verified:true
})

await user.save()

res.json({message:"User registered successfully"})

}catch(err){

res.status(500).json(err)

}

})


// LOGIN

router.post("/login", async(req,res)=>{

try{

const {email,password} = req.body

const user = await User.findOne({email})

if(!user){
return res.status(400).json({message:"User not found"})
}

const isMatch = await bcrypt.compare(password,user.password)

if(!isMatch){
return res.status(400).json({message:"Invalid password"})
}

if(!user.certificate){
return res.status(403).json({message:"Certification required to login"})
}

const token = jwt.sign(
{id:user._id},
process.env.JWT_SECRET,
{expiresIn:"1d"}
)

res.json({
token,
name:user.name,
skill:user.skill
})

}catch(err){

res.status(500).json(err)

}

})

module.exports = router