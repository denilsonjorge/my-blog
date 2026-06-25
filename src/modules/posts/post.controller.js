import {Posts,Post_Tags} from './post.service.js';

export default class PostController{
    static async posts(req,res){
        res.status(200).json({message:"/posts - all"})
        return;
    }
    static async postsFilter(req,res){
        res.status(200).json({message:"/posts?category=&tag=&page=&limit="})
        return;
    }
    static async postSlug(req,res){
        res.status(200).json({message:"/posts/:slug"})
        return;
    }
    static async postId(req,res){
        res.status(200).json({message:"/posts/:id"})
        return;
    }
    static async postIdPublish(req,res){
        res.status(200).json({message:"/posts/:id/publish"})
        return;
    }
    static async postDelete(req,res){
        res.status(200).json({message:"/posts/:id/"})
        return;
    }
    static async createPost(req,res){
        res.status(200).json({message:"/posts - create"})
        return;
    }
}