import express from "express";
import { Router } from "express";
import { config } from "dotenv";
import sequelize from "./config/database.js";
import authRouter from "./modules/auth/auth.routes.js";
import postRouter from "./modules/posts/post.routes.js";
import categoryRouter from "./modules/categories/category.routes.js"
import commentRouter from "./modules/comments/comment.routes.js"
import userRouter from "./modules/users/user.routes.js";

config();

const app=express();
const port=process.env.PORT||4000;
const router = Router()

app.use(express.json());
app.use(express.urlencoded())
app.use("/",authRouter,postRouter,categoryRouter,commentRouter,userRouter)
// app.use("/",postRouter)
app.use((req,res)=>{
    res.status(404).json({message:"route not found"})
})

app.listen(port,()=>console.log(`server is running on http://localhost:${port}/`))
