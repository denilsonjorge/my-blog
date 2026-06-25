import {Router} from "express";
import UserController from "./user.controller.js";
const router=Router();

router.post("/user",UserController.createUser);


export default router