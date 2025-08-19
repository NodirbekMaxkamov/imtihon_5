import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export const jwtService = {
    createToken: (payload,expiresIn,privateToken = false) =>  jwt.sign(payload,privateToken ?  process.env.refresh_secret_key : process.env.token_key, {expiresIn}),
    verifyToken: (token,privateToken = false) => jwt.verify(token, privateToken ?  process.env.refresh_secret_key : process.env.token_key)
};