import { ClientError, globalError } from "shokhijakhon-error-handler"
import { jwtService } from "../lib/jwt.js";
import userModel from "../model/user.model.js";

export const refreshToken = async (req,res,next) => {
    try{
        let refreshToken = req.cookies.refreshToken;
        if(!refreshToken) throw new ClientError("Refresh token not found",404);
        let parseToken = jwtService.verifyToken(refreshToken,true);
        let findUser = await userModel.findById(parseToken.user_id);
        if(!findUser) throw new ClientError("Unauthorized",401);
        if(req.headers["user-agent"] !== parseToken.userAgent) throw new ClientError("Unauthorized",401);
        req.user = parseToken;
        let payload = {user_id:findUser._id,userAgent:req.headers["user-agent"]};
        let accessToken = jwtService.createToken(payload,"15m");
        res.cookie("accessToken",accessToken,{http:true,maxAge:(1000*60)*15});
        return res.json({message:"Success"})
    }catch(err){
        return globalError(err,res)
    }
}