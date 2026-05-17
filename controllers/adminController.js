const admins = require("../model/adminModel")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

//register
exports.registerController = async (req,res)=>{
    console.log('inside registercontroller');
    console.log(req.body)
    const {teacherName,email,password} = req.body
    //chweck email
    const existinguser = await admins.findOne({email})
    if (existinguser){
        console.log("Admin already presnt Plz Login");
        
    }else{
        //if not present add
        let encryptedPassword = await bcrypt.hash(password,10)
        const newAdmin = await admins.create({
            teacherName,email,password:encryptedPassword
        })
        res.status(201).json(newAdmin)
    }
    
}

exports.loginController = async (req,res)=>{
    console.log("Inside login controller ");
    const {email,password} = req.body
    const existingUser =await admins.findOne({email})
    if(existingUser){
    const isPassWordMatch = await bcrypt.compare(password,existingUser.password)
    if(isPassWordMatch){
        const token = jwt.sign({email},process.env.JWTSECRET)
        res.status(200).json({admin:existingUser,token})
    }else{
        res.status(409).json("Invalid Email or Password!!!")
    }
    }else{
        res.status(409).json("Invalid Email... Prease check with authority")
    }
    
}