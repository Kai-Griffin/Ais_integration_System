import pool from "../config/db.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

// validation
export const createUser = async (userProfile,Email,Password) =>{
    if(Email.trim() === '' ||
          Password.trim() === '' ){
          const error = new TypeError (
                'Email, Password are required.'
            )
            error.statusCode = 400;
            throw error;
          }

          if(!validator.isEmail(Email)){
            const error = new TypeError ('Invalid emaild address.')
            error.statusCode = 400;
            throw error;
          }

          if(!validator.isStrongPassword(Password)){
            const error = new TypeError ('Password is not strong enough.')
            error.statusCode = 400;
            throw error;
          }


          const [user] = await pool.query("SELECT Email From tbluser  Where Email = ?", [Email]);

          if(!user.length === 1){
            const error = new Error(`The email ${Email} is alrady used.`)
            error.statusCode = 400;
            throw error;
          }

          const salt = bcrypt.genSaltSync(10);
          const hashedPassword = bcrypt.hashSync(Password, salt);
          
           //change
          const response = await fetch(
            `https://ais-simulated-legacy.onrender.com/api/students`,{
             method: "POST",
             header: {
                   'content-type' : 'application/json'
             },
             body:JSON.stringify(userProfile) 
            } );
            const result = await response.json();
           //change

          const [newUser] =  await pool.query(
            "INSERT INTO tbluser(Email,Password) VALUES(?,?)",
             [Email,hashedPassword]
          );

          return newUser;


}