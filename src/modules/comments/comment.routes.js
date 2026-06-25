import { Router } from "express";
import CommentController from "./comment.controller.js";
const router = Router();

router.post("/posts/:postid/comment",CommentController.commentId);
router.patch("/posts/:postid/comment",CommentController.editComment);
router.delete("/posts/:postid/comment",CommentController.deleteComment);

export default router