import {Router} from "express";
import CategoryController from "./category.controller.js";
import auth from "../../midleware/auth.js";

const router=Router();


router.get("/categories",CategoryController.categories)
router.post("/categories",auth,CategoryController.CreateCategory)
router.put("/category/:id",CategoryController.EditCategory)

export default router