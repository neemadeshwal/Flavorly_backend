import express from "express";
import {
  deleteRecipe,
  getAllRecipe,
  getSingleRecipe,
  getUserLikedRecipes,
  getUserRecipes,
  newRecipe,
  relatedRecipes,
  toggleRecipeFavorite,
  updateRecipe,
} from "../controllers/recipe.controllers";
import { authenticated } from "../middleware/auth.middleware";

const RecipeRouter = express.Router();

RecipeRouter.get("/", authenticated, getAllRecipe);
RecipeRouter.get(
  "/myrecipe/myFavouriteRecipes",
  authenticated,
  getUserLikedRecipes
);
RecipeRouter.post("/new", authenticated, newRecipe);

RecipeRouter.get("/:id", authenticated, getSingleRecipe);

RecipeRouter.patch("/:id", authenticated, updateRecipe);

RecipeRouter.delete("/:id", authenticated, deleteRecipe);

RecipeRouter.get("/myrecipe/:uid", authenticated, getUserRecipes);

RecipeRouter.get("/relatedRecipe/:id", authenticated, relatedRecipes);

RecipeRouter.patch(
  "/toggleRecipeFavourite/:id",
  authenticated,
  toggleRecipeFavorite
);

export default RecipeRouter;
