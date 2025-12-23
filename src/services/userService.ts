import userModel from "../models/userModel.js";
import bcrypt from "bcrypt"
import Jwt from "jsonwebtoken"

interface RegisterParams {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export const register = async ({
    firstName, lastName, email, password}:
     RegisterParams) => {
    const findUser = await userModel.findOne({ email })

    if(findUser){
        return {  dete: " user already exists!", statusCode: 400 };
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = new userModel({ email,password:hashedPassword,firstName, lastName })
    await newUser.save()

    return {dete: generateJWT({firstName, lastName, email }), statusCode: 200};
};

interface LoginParams {
    email: string;
    password:string;
}
export const Login = async ({ email, password }: LoginParams ) => {
     const findUser = await userModel.findOne({ email })
     
     
     if(!findUser){
           return {  dete: " Incorrect email or password!", statusCode:401}
       }

       const passswordMatch = await bcrypt.compare(password, findUser.password);
       if(passswordMatch){
        return { dete: generateJWT({email, firstName: findUser.firstName, lastName:findUser.lastName}), statusCode:200};
       }
         return {dete: " Incorrect email or password!", statusCode:402};
};
const generateJWT = (dete: any) => {
return Jwt.sign(dete,'ji13hdwiand3234fninfi3545fskrn556563')
}