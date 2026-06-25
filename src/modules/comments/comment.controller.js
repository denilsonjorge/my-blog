import Comments from './comment.service.js';
export default class CommentController {
    static async commentId(req,res){
        const {postid} = req.params;
        res.status(200).json({message:`/posts/${postid}/comments`});
        return;
    }
    static async editComment(req,res){
        const {id} = req.params;
        res.status(200).json({message:`/comment/${id}`});
        return;
    }
    static async deleteComment(req,res){
        const {id} = req.params;
        res.status(200).json({message:`/comment/${id}`});
        return;
    }

}