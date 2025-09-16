"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const recipe_controllers_1 = require("../controllers/recipe.controllers");
const auth_middleware_1 = require("../middleware/auth.middleware");
const RecipeRouter = express_1.default.Router();
RecipeRouter.get("/", auth_middleware_1.authenticated, recipe_controllers_1.getAllRecipe);
RecipeRouter.get("/myrecipe/myFavouriteRecipes", auth_middleware_1.authenticated, recipe_controllers_1.getUserLikedRecipes);
RecipeRouter.post("/new", auth_middleware_1.authenticated, recipe_controllers_1.newRecipe);
RecipeRouter.get("/:id", auth_middleware_1.authenticated, recipe_controllers_1.getSingleRecipe);
RecipeRouter.patch("/:id", auth_middleware_1.authenticated, recipe_controllers_1.updateRecipe);
RecipeRouter.delete("/:id", auth_middleware_1.authenticated, recipe_controllers_1.deleteRecipe);
RecipeRouter.get("/myrecipe/:uid", auth_middleware_1.authenticated, recipe_controllers_1.getUserRecipes);
RecipeRouter.get("/relatedRecipe/:id", auth_middleware_1.authenticated, recipe_controllers_1.relatedRecipes);
RecipeRouter.patch("/toggleRecipeFavourite/:id", auth_middleware_1.authenticated, recipe_controllers_1.toggleRecipeFavorite);
exports.default = RecipeRouter;
