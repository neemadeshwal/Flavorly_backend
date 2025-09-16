"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleRecipeFavorite = exports.getUserLikedRecipes = exports.relatedRecipes = exports.getUserRecipes = exports.deleteRecipe = exports.updateRecipe = exports.newRecipe = exports.getSingleRecipe = exports.getAllRecipe = void 0;
const error_middleware_1 = require("../middleware/error.middleware");
const errorHandler_1 = __importDefault(require("../utils/errorHandler"));
const recipe_model_1 = require("../models/recipe/recipe.model");
const user_model_1 = require("../models/auth/user.model");
exports.getAllRecipe = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        return next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const { featured, category, limit, editorsChoice, popularRecipes } = req.query;
    let filter = {};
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
    const allRecipe = yield recipe_model_1.Recipe.find(filter)
        .limit(Number(limit) || 20)
        .populate("createdBy")
        .populate("favouriteArray");
    res.status(200).json({
        success: true,
        message: "Successfully fetched all recipe.",
        recipes: allRecipe,
    });
}));
exports.getSingleRecipe = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        return next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const id = req.params.id;
    if (!id) {
        return next(new errorHandler_1.default("id not provided", 400));
    }
    const recipe = yield recipe_model_1.Recipe.findOne({ _id: id })
        .populate("createdBy")
        .populate("favouriteArray");
    if (!recipe) {
        return next(new errorHandler_1.default("Recipe doesnt exist", 400));
    }
    res.status(200).json({
        success: true,
        message: "Successfully fetched single recipe",
        recipe,
    });
}));
exports.newRecipe = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        return next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const { title, description, ingredients, instructions, imageUrl, category, isFeatured, isEditorsChoice, isPopularRecipe, timeTaken, calories, protein, fats, carbs, isVeg, cuisineType, } = req.body;
    if (!title ||
        !description ||
        !ingredients ||
        !instructions ||
        !imageUrl ||
        !timeTaken ||
        !calories ||
        !protein ||
        !fats ||
        !carbs ||
        isVeg === undefined) {
        return next(new errorHandler_1.default("Provide all required recipe fields.", 400));
    }
    const newRecipe = yield recipe_model_1.Recipe.create({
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
}));
exports.updateRecipe = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        return next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const { id } = req.params;
    if (!id) {
        return next(new errorHandler_1.default("Recipe id not provided", 400));
    }
    const recipe = yield recipe_model_1.Recipe.findById(id);
    if (!recipe) {
        return next(new errorHandler_1.default("Recipe not found", 404));
    }
    if (String(recipe.createdBy) !== String(user._id)) {
        return next(new errorHandler_1.default("You are not authorized to update this recipe", 403));
    }
    const { title, description, ingredients, instructions, imageUrl, category, isFeatured, isEditorsChoice, isPopularRecipe, timeTaken, calories, protein, fats, carbs, isVeg, cuisineType, } = req.body;
    const updateObj = {};
    if (title)
        updateObj.title = title;
    if (description)
        updateObj.description = description;
    if (ingredients)
        updateObj.ingredients = ingredients;
    if (instructions)
        updateObj.instructions = instructions;
    if (imageUrl)
        updateObj.imageUrl = imageUrl;
    if (category)
        updateObj.category = category;
    if (isFeatured !== undefined)
        updateObj.isFeatured = isFeatured;
    if (isEditorsChoice !== undefined)
        updateObj.isEditorsChoice = isEditorsChoice;
    if (isPopularRecipe !== undefined)
        updateObj.isPopularRecipe = isPopularRecipe;
    if (timeTaken)
        updateObj.timeTaken = timeTaken;
    if (calories !== undefined)
        updateObj.calories = calories;
    if (protein !== undefined)
        updateObj.protein = protein;
    if (fats !== undefined)
        updateObj.fats = fats;
    if (carbs !== undefined)
        updateObj.carbs = carbs;
    if (isVeg !== undefined)
        updateObj.isVeg = isVeg;
    if (cuisineType)
        updateObj.cuisineType = cuisineType;
    const updatedRecipe = yield recipe_model_1.Recipe.findByIdAndUpdate(id, updateObj, {
        new: true,
        runValidators: true,
    });
    res.status(200).json({
        success: true,
        message: "Recipe updated successfully",
        recipe: updatedRecipe,
    });
}));
exports.deleteRecipe = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        return next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const { id } = req.params;
    if (!id) {
        return next(new errorHandler_1.default("Recipe id not provided", 400));
    }
    const recipe = yield recipe_model_1.Recipe.findById(id);
    if (!recipe) {
        return next(new errorHandler_1.default("Recipe not found", 404));
    }
    if (String(recipe.createdBy) !== String(user._id)) {
        return next(new errorHandler_1.default("You are not authorized to delete this recipe", 403));
    }
    yield recipe_model_1.Recipe.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Recipe deleted successfully",
    });
}));
exports.getUserRecipes = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        throw new errorHandler_1.default("Unauthorized request", 401);
    }
    const { uid } = req.params;
    if (!uid) {
        throw new errorHandler_1.default("id not provided", 400);
    }
    const foundUser = yield user_model_1.User.findOne({ uid });
    if (!foundUser) {
        throw new errorHandler_1.default("User not found", 404);
    }
    console.log(foundUser);
    const recipes = yield recipe_model_1.Recipe.find({ createdBy: foundUser._id })
        .populate("createdBy")
        .populate("favouriteArray");
    console.log(recipes, "recipes");
    if (!recipes) {
        throw new errorHandler_1.default("not found", 404);
    }
    return res.status(200).json({
        success: true,
        data: recipes,
    });
}));
exports.relatedRecipes = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        throw new errorHandler_1.default("Unauthorized request", 401);
    }
    const { id } = req.params;
    console.log(id, "realted");
    if (!id) {
        throw new errorHandler_1.default("id not provided", 400);
    }
    const recipeExist = yield recipe_model_1.Recipe.findOne({ _id: id });
    if (!recipeExist) {
        throw new errorHandler_1.default("Recipe donot exist", 404);
    }
    const category = recipeExist.category;
    const cuisineType = recipeExist.cuisineType;
    const recipes = yield recipe_model_1.Recipe.find({
        $or: [{ category: category }, { cuisineType: cuisineType }],
        _id: { $ne: id },
    });
    console.log(recipes, "recipes");
    return res.status(200).json({
        success: true,
        message: "recipe related list",
        recipes,
    });
}));
exports.getUserLikedRecipes = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        throw new errorHandler_1.default("Unauthorized request", 401);
    }
    console.log(user, "userdata");
    const userRecipe = yield recipe_model_1.Recipe.find({ favouriteArray: user._id })
        .populate("createdBy")
        .populate("favouriteArray");
    return res.status(200).json({
        success: true,
        message: "recipe related list",
        recipes: userRecipe,
    });
}));
exports.toggleRecipeFavorite = (0, error_middleware_1.asyncErrorHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    if (!user) {
        return next(new errorHandler_1.default("Unauthorized request", 401));
    }
    const { id } = req.params;
    console.log(id, "in toggle");
    if (!id) {
        return next(new errorHandler_1.default("Recipe id not provided", 400));
    }
    const recipe = yield recipe_model_1.Recipe.findById(id);
    if (!recipe) {
        return next(new errorHandler_1.default("Recipe not found", 404));
    }
    const userIdString = String(user._id);
    console.log(recipe, "recieps in toggle");
    const isFavorited = recipe.favouriteArray.some((favId) => String(favId) === userIdString);
    let updatedRecipe;
    if (isFavorited) {
        // Remove from favorites
        updatedRecipe = yield recipe_model_1.Recipe.findByIdAndUpdate(id, { $pull: { favouriteArray: user._id } }, { new: true, runValidators: true })
            .populate("createdBy")
            .populate("favouriteArray");
    }
    else {
        // Add to favorites
        updatedRecipe = yield recipe_model_1.Recipe.findByIdAndUpdate(id, { $addToSet: { favouriteArray: user._id } }, { new: true, runValidators: true })
            .populate("createdBy")
            .populate("favouriteArray");
    }
    console.log(exports.updateRecipe, "updaterecipe");
    res.status(200).json({
        success: true,
        message: isFavorited
            ? "Recipe removed from favorites"
            : "Recipe added to favorites",
        recipe: updatedRecipe,
        isFavorited: !isFavorited,
    });
}));
