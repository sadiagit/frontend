import mongoose, {model} from "mongoose";
import {TodoSchema, Todo} from "./schema";

export const TodoModel = mongoose.models.todos || model<Todo>("todos", TodoSchema);
