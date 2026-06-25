import {Router} from "express";
import PostController from "./post.controller.js";
import auth from "../../midleware/auth.js";

const router=Router();


router.get("/posts",PostController.postsFilter)
router.get("/posts/:slug",PostController.postSlug)
router.post("/posts",PostController.createPost)
router.patch("/posts/:id",PostController.postId)
router.patch("/posts/:id/publish",auth,PostController.postIdPublish)
router.delete("/posts/:id",PostController.postDelete)
router.get("/posts/",PostController.posts)

export default router