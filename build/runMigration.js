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
const mongoose_1 = __importDefault(require("mongoose"));
const recipe_model_1 = require("./models/recipe/recipe.model");
function runMigration() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield mongoose_1.default.connect(process.env.MONGO_URI, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });
            const result = yield recipe_model_1.Recipe.updateMany({ isFavourite: { $type: "bool" } }, [
                {
                    $set: {
                        isFavourite: {
                            $cond: {
                                if: { $eq: ["$isFavourite", true] },
                                then: [],
                                else: [],
                            },
                        },
                    },
                },
            ]);
            console.log(`Documents matched: ${result.matchedCount}`);
            console.log(`Documents modified: ${result.modifiedCount}`);
            yield mongoose_1.default.disconnect();
        }
        catch (error) {
            console.error("Migration failed:", error);
            process.exit(1);
        }
    });
}
runMigration();
