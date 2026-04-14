
import * as UserModel from "../Model/userModel.js";

export const register = async (req, res, next) =>{
    const {name,
           birthdate,
           address,
           program,
           studentStatus,
           Email,Password} = req.body;

    try{
        const userProfile = {name,birthdate,address,program,studentStatus,};
        const user = await UserModel.createUser(userProfile,Email,Password);
        res.status(201).json({
            success: true,
            message: [
                {result:" A new account has been created!"}
            ]
        });

    }catch(e){
        console.log(e);
        res.status(500).json({success: false, message: "Internal Server Error"});
    }

}


export const login = async (req, res, next) => {
    const {Email, Password} = req.body;

    try{
        const token = await UserModel.login(Email, Password);
        res.status(200).json({
            success: true,
            message: [{result: "login successful", token}],
        });
    }
    catch(e){
        console.log(e);
        res.status(500).json({success: false, message: "Internal Server Error"});
    }   
}
