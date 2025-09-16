"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Recipe = void 0;
const mongoose = require("mongoose");
const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
        required: true,
    },
    ingredients: {
        type: [
            {
                name: {
                    type: String,
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                },
                unit: {
                    type: String,
                    required: true,
                },
            },
        ],
        required: true,
    },
    instructions: {
        type: [
            {
                stepNumber: {
                    type: Number,
                    required: true,
                },
                title: {
                    type: String,
                    required: true,
                },
                text: {
                    type: String,
                    required: true,
                },
            },
        ],
        required: true,
    },
    imageUrl: {
        type: String,
        trim: true,
        required: true,
    },
    category: {
        type: String,
        enum: [
            "breakfast",
            "lunch",
            "dinner",
            "snack",
            "dessert",
            "beverage",
            "appetizer",
            "main course",
            "side dish",
            "salad",
            "soup",
            "smoothie",
            "grill",
            "baking",
        ],
        required: true,
    },
    isFeatured: {
        type: Boolean,
        default: false,
    },
    isEditorsChoice: {
        type: Boolean,
        default: false,
    },
    favouriteArray: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],
    isPopularRecipe: {
        type: Boolean,
        default: false,
    },
    timeTaken: {
        type: String,
        required: true,
    },
    calories: {
        type: Number,
        required: true,
        min: 0,
    },
    protein: {
        type: Number,
        required: true,
        min: 0,
    },
    fats: {
        type: Number,
        required: true,
        min: 0,
    },
    carbs: {
        type: Number,
        required: true,
        min: 0,
    },
    isVeg: {
        type: Boolean,
        required: true,
    },
    cuisineType: {
        type: String,
        enum: [
            "Indian",
            "Italian",
            "Chinese",
            "Mexican",
            "Thai",
            "French",
            "American",
            "Mediterranean",
            "Japanese",
            "Other",
        ],
        required: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, {
    timestamps: true,
});
exports.Recipe = mongoose.model("Recipe", recipeSchema);
