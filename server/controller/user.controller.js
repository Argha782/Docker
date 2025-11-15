import User from "../models/user.model.js"
import bcrypt from "bcrypt"

export const userRegister= async (req,res) => {
        try {
            const{email,password}=req.body
            if(!email){
                return res.status(400).json({message:"Email is missing"})
            }
            if(!password ){
                return res.status(400).json({message:"Password is missing"})
            }
            const user=await User.findOne({email})
            if(user){
                return res.status(400).json({message:"User already exists"})
            }
            const hashedPw= await bcrypt.hash(password,10)
            const newUser=await User.create({
                email,
                password:hashedPw
            })
            console.log("Registeres user:",newUser);
            
            res.status(201).json({
                message:"User Registered successfully",
                user:newUser
            })
        }catch (error) {
            return res.status(500).json({message:"Server error"})
        }
       
    res.send("User Registered")
}