import { Schema, InferSchemaType } from "mongoose";

export const TodoSchema:Schema= new Schema<Todo>({
  todo_id: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
    completed: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

export declare type Todo = InferSchemaType<typeof TodoSchema>;