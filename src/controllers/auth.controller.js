import { ClientError, globalError } from "shokhijakhon-error-handler"
import userModel from "../model/user.model.js";
import { HashService } from "../lib/hash.js";
import { registerValidator } from "../utils/validator.js";
import { emailService } from "../utils/emailService.js";
import { jwtService } from "../lib/jwt.js";
export default{
    async REGISTER(req,res){
        try{
            let newUser = req.body;
            let validate = await registerValidator.validateAsync(newUser,{abortEarly:false});
            if(validate.error) throw new ClientError(validate.error.message,400);
            let checkUser = await userModel.findOne({email:newUser.email});
            if(checkUser) throw new ClientError("User already exists",400);
            newUser.password  = await HashService.hashPassword(newUser.password);
            let otp = Array.from({length:6}, () => Math.ceil(Math.random() * 9)).join("");
            let otpTime = Date.now() + 120000;
            await emailService(newUser.email,otp);
            await userModel.insertOne({
                ...newUser,
                otp,
                otpTime
            });
            return res.status(201).json({message:"User successfully registered,enter password for your email!",status:201});
        }catch(err){
            return globalError(err,res)
        }
    },
    async VERIFY(req,res){
        try{
            let {email,otp} = req.body;
            let checkUser = await userModel.findOne({email});
            if(!checkUser) throw new ClientError("User not found",404);
            if(checkUser.isVerified) throw new ClientError("Bad request",400);
            let currentTime = Date.now();
            if(checkUser.otpTime<currentTime){
                await userModel.findOneAndUpdate({email},{otp:null})
                throw new ClientError("OTP expired",400);
            };
            if(otp !== checkUser.otp) throw new ClientError("Invalid OTP",400);
            await userModel.findOneAndUpdate({email},{isVerified:true});
            return res.json({message:"OTP successfully verified"});
        }catch(err){
            return globalError(err,res)
        }
    },
    async RESEND_PASSWORD(req,res){
        try{
            let user = req.body;
            let checkUser = await userModel.findOne({email:user.email});
            if(!checkUser) throw new ClientError("User not found",404);
            let otp = Array.from({length:6}, () => Math.ceil(Math.random() * 9)).join("");
            let otpTime = Date.now() + 120000;

            await emailService(user.email,otp);
            await userModel.findOneAndUpdate({email:user.email},{otp,otpTime})

            return res.json({message:"OTP requested again",status:200});
        }catch(err){
            return globalError(err,res)
        }
    },
    async LOGIN(req,res){
        try{
            const {email,password} = req.body;
            let checkUser = await userModel.findOne({email});
            if(!checkUser) throw new ClientError("User not found",404);
            let checkPassword = await HashService.comparePassword(password,checkUser.password);
            if(!checkPassword) throw new ClientError("User not found",404);
            let payload = {user_id:checkUser.id,userAgent:req.headers["user-agent"]};
            let accessToken = jwtService.createToken(payload,"15m");
            let refreshToken = jwtService.createToken(payload,"7d",true);
            res.cookie("accessToken",accessToken,{http:true,maxAge:(1000*60)*15});
            res.cookie("refreshToken",refreshToken,{http:true,maxAge:(1000*60)*60*24*7})
            return res.json({message:"User successfully logged in",accessToken});
        }catch(err){
            return globalError(err,res)
        }
    },
    async FORGET_PASSWORD(req,res){
        try{
            let {email} = req.body;
            let findUser = await userModel.findOne({email});
            if(!findUser) throw new ClientError("User not found",404);
            await userModel.updateOne({email}, {isVerified:false});
            let otp = Array.from({length:6}, () => Math.ceil(Math.random()*9)).join("");
            let otpTime = Date.now() + 120000;
            await emailService(email,otp);
            await userModel.updateOne({email}, {otp,otpTime});
            return res.status(200).json({message:"Code has been send please check your email"})
        }catch(err){
            return globalError(err,res)
        }
    },
    async CHANGE_PASSWORD(req,res){
        try{
            let {email,new_password} = req.body;
            let findUser = await userModel.findOne({email});
            if(!findUser) throw new ClientError("User not found",404);
            new_password = await HashService.hashPassword(new_password);
            await userModel.updateOne({email},{password:new_password});
            return res.json({message:"Password successfully changed!"});
        }catch(err){
            return globalError(err,res)
        }
    }
} 

