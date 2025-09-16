import { Request, Response, NextFunction } from "express";
import { asyncErrorHandler } from "../middleware/error.middleware";
import ErrorHandler from "../utils/errorHandler";
import { Recipe } from "../models/recipe/recipe.model";
import { User } from "../models/auth/user.model";

export const getAllRecipe = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      return next(new ErrorHandler("Unauthorized request", 401));
    }

    const { featured, category, limit, editorsChoice, popularRecipes } =
      req.query;

    let filter: any = {};
    if (featured) {
      filter.isFeatured = featured === "true";
    }

    if (category) {
      filter.category = category;
    }

    if (popularRecipes) {
      filter.isPopularRecipe = popularRecipes === "true";
    }

    if (editorsChoice) {
      filter.isEditorsChoice = editorsChoice === "true";
    }

    const allRecipe = await Recipe.find(filter)
      .limit(Number(limit) || 20)
      .populate("createdBy")
      .populate("favouriteArray");
    res.status(200).json({
      success: true,
      message: "Successfully fetched all recipe.",
      recipes: allRecipe,
    });
  }
);

export const getSingleRecipe = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(new ErrorHandler("Unauthorized request", 401));
    }
    const id = req.params.id;

    if (!id) {
      return next(new ErrorHandler("id not provided", 400));
    }

    const recipe = await Recipe.findOne({ _id: id })
      .populate("createdBy")
      .populate("favouriteArray");

    if (!recipe) {
      return next(new ErrorHandler("Recipe doesnt exist", 400));
    }
    res.status(200).json({
      success: true,
      message: "Successfully fetched single recipe",
      recipe,
    });
  }
);

export const newRecipe = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      return next(new ErrorHandler("Unauthorized request", 401));
    }

    const {
      title,
      description,
      ingredients,
      instructions,
      imageUrl,
      category,
      isFeatured,
      isEditorsChoice,
      isPopularRecipe,
      timeTaken,
      calories,
      protein,
      fats,
      carbs,
      isVeg,
      cuisineType,
    } = req.body;

    if (
      !title ||
      !description ||
      !ingredients ||
      !instructions ||
      !imageUrl ||
      !timeTaken ||
      !calories ||
      !protein ||
      !fats ||
      !carbs ||
      isVeg === undefined
    ) {
      return next(new ErrorHandler("Provide all required recipe fields.", 400));
    }

    const newRecipe = await Recipe.create({
      title,
      description,
      ingredients,
      instructions,
      imageUrl,
      category,
      isFeatured,
      isEditorsChoice,
      isPopularRecipe,
      timeTaken,
      calories,
      protein,
      fats,
      carbs,
      isVeg,
      cuisineType,
      createdBy: user._id,
    });

    return res.status(201).json({
      success: true,
      message: "New Recipe created successfully",
      newRecipe,
    });
  }
);

export const updateRecipe = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(new ErrorHandler("Unauthorized request", 401));
    }

    const { id } = req.params;

    if (!id) {
      return next(new ErrorHandler("Recipe id not provided", 400));
    }

    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return next(new ErrorHandler("Recipe not found", 404));
    }

    if (String(recipe.createdBy) !== String(user._id)) {
      return next(
        new ErrorHandler("You are not authorized to update this recipe", 403)
      );
    }
    const {
      title,
      description,
      ingredients,
      instructions,
      imageUrl,
      category,
      isFeatured,
      isEditorsChoice,
      isPopularRecipe,
      timeTaken,
      calories,
      protein,
      fats,
      carbs,
      isVeg,
      cuisineType,
    } = req.body;

    const updateObj: any = {};

    if (title) updateObj.title = title;
    if (description) updateObj.description = description;
    if (ingredients) updateObj.ingredients = ingredients;
    if (instructions) updateObj.instructions = instructions;
    if (imageUrl) updateObj.imageUrl = imageUrl;
    if (category) updateObj.category = category;
    if (isFeatured !== undefined) updateObj.isFeatured = isFeatured;
    if (isEditorsChoice !== undefined)
      updateObj.isEditorsChoice = isEditorsChoice;
    if (isPopularRecipe !== undefined)
      updateObj.isPopularRecipe = isPopularRecipe;
    if (timeTaken) updateObj.timeTaken = timeTaken;
    if (calories !== undefined) updateObj.calories = calories;
    if (protein !== undefined) updateObj.protein = protein;
    if (fats !== undefined) updateObj.fats = fats;
    if (carbs !== undefined) updateObj.carbs = carbs;
    if (isVeg !== undefined) updateObj.isVeg = isVeg;
    if (cuisineType) updateObj.cuisineType = cuisineType;

    const updatedRecipe = await Recipe.findByIdAndUpdate(id, updateObj, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      recipe: updatedRecipe,
    });
  }
);

export const deleteRecipe = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(new ErrorHandler("Unauthorized request", 401));
    }

    const { id } = req.params;

    if (!id) {
      return next(new ErrorHandler("Recipe id not provided", 400));
    }

    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return next(new ErrorHandler("Recipe not found", 404));
    }

    if (String(recipe.createdBy) !== String(user._id)) {
      return next(
        new ErrorHandler("You are not authorized to delete this recipe", 403)
      );
    }

    await Recipe.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });
  }
);

export const getUserRecipes = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler("Unauthorized request", 401);
    }

    const { uid } = req.params;

    if (!uid) {
      throw new ErrorHandler("id not provided", 400);
    }
    const foundUser = await User.findOne({ uid });

    if (!foundUser) {
      throw new ErrorHandler("User not found", 404);
    }
    console.log(foundUser);
    const recipes = await Recipe.find({ createdBy: foundUser._id })
      .populate("createdBy")
      .populate("favouriteArray");

    console.log(recipes, "recipes");

    if (!recipes) {
      throw new ErrorHandler("not found", 404);
    }

    return res.status(200).json({
      success: true,
      data: recipes,
    });
  }
);

export const relatedRecipes = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler("Unauthorized request", 401);
    }

    const { id } = req.params;

    console.log(id, "realted");

    if (!id) {
      throw new ErrorHandler("id not provided", 400);
    }

    const recipeExist = await Recipe.findOne({ _id: id });

    if (!recipeExist) {
      throw new ErrorHandler("Recipe donot exist", 404);
    }
    const category = recipeExist.category;
    const cuisineType = recipeExist.cuisineType;

    const recipes = await Recipe.find({
      $or: [{ category: category }, { cuisineType: cuisineType }],
      _id: { $ne: id },
    });
    console.log(recipes, "recipes");
    return res.status(200).json({
      success: true,
      message: "recipe related list",
      recipes,
    });
  }
);
export const getUserLikedRecipes = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      throw new ErrorHandler("Unauthorized request", 401);
    }
    console.log(user, "userdata");

    const userRecipe = await Recipe.find({ favouriteArray: user._id })
      .populate("createdBy")
      .populate("favouriteArray");

    return res.status(200).json({
      success: true,
      message: "recipe related list",
      recipes: userRecipe,
    });
  }
);

export const toggleRecipeFavorite = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(new ErrorHandler("Unauthorized request", 401));
    }

    const { id } = req.params;

    console.log(id, "in toggle");

    if (!id) {
      return next(new ErrorHandler("Recipe id not provided", 400));
    }

    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return next(new ErrorHandler("Recipe not found", 404));
    }

    const userIdString = String(user._id);
    console.log(recipe, "recieps in toggle");
    const isFavorited = recipe.favouriteArray.some(
      (favId: string) => String(favId) === userIdString
    );

    let updatedRecipe;
    if (isFavorited) {
      // Remove from favorites
      updatedRecipe = await Recipe.findByIdAndUpdate(
        id,
        { $pull: { favouriteArray: user._id } },
        { new: true, runValidators: true }
      )
        .populate("createdBy")
        .populate("favouriteArray");
    } else {
      // Add to favorites
      updatedRecipe = await Recipe.findByIdAndUpdate(
        id,
        { $addToSet: { favouriteArray: user._id } },
        { new: true, runValidators: true }
      )
        .populate("createdBy")
        .populate("favouriteArray");
    }

    console.log(updateRecipe, "updaterecipe");

    res.status(200).json({
      success: true,
      message: isFavorited
        ? "Recipe removed from favorites"
        : "Recipe added to favorites",
      recipe: updatedRecipe,
      isFavorited: !isFavorited,
    });
  }
);
