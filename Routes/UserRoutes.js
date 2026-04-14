import * as UserController from "../Controllers/UserController.js";
import express from "express"

const userRoutes = express.Router();

userRoutes.post('/register', UserController.register);
userRoutes.post('/login', UserController.login);

export default userRoutes;