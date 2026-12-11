import { body, query } from "express-validator";

export const createCategoryValidator = [
  body("name")
    .not().isArray().withMessage("name must be a string").bail()
    .isString().withMessage("name must be a string").bail()
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage("name must be between 1 and 255 characters"),
  body("description")
    .not().isArray().withMessage("description must be a string").bail()
    .isString().withMessage("description must be a string").bail()
    .trim()
    .isLength({ min: 1 })
    .withMessage("description is required"),
];

export const categoryPaginationValidator = [
  query("page")
    .optional()
    .isString().withMessage("page must be a single value").bail()
    .isInt({ min: 1 }).withMessage("page must be an integer greater than 0"),
  query("limit")
    .optional()
    .isString().withMessage("limit must be a single value").bail()
    .isInt({ min: 1 }).withMessage("limit must be an integer greater than 0"),
];