import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.ts";
import { validate } from "../middlewares/validateData.ts";
import {
  categoryPaginationValidator,
  createCategoryValidator,
} from "../validators/category.ts";

export class CategoryRoutes {
  static get router(): Router {
    const router = Router();
    const categoryController = new CategoryController();

    router.get("/", categoryPaginationValidator, validate, categoryController.getCategories);
    router.post("/", createCategoryValidator, validate, categoryController.createCategory);

    return router;
  }
}