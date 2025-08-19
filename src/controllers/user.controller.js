import { globalError } from "shokhijakhon-error-handler"
import userModel from "../model/user.model.js";

export default{
    async GET(req,res){
        try{
            let users = await userModel.find();
            return res.json(users)
        }catch(err){
            return globalError(err,res)
        }
    }
}