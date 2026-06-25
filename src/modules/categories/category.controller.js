import {Categories,Tags} from './category.service.js';    
export default class CategoryController {
    static async categories(req,res){
        return res.status(200).json({message:"categories"});
    }
    static async CreateCategory(req,res){
        return res.status(200).json({message:"create category"});
    }
    static async EditCategory(req,res){
        return res.status(200).json({message: "category /:id"});
    }
}