import { TodoModel } from "./model";
import { Todo } from "./schema";
import { FindTodoTpe } from "./custom";
import { QueryOptions } from "mongoose";


async function findTodo(filter: FindTodoTpe): Promise<Todo> {
    try {
        const todo = await TodoModel.findOne(filter);
        return todo as Todo;
    }
    catch (error) {
        console.error("Error finding todos:", error);
    }
    return {} as Todo;
}

async function findAllTodos(): Promise<Todo[] | []> {
    try {
        const todos = await TodoModel.find({});
        return todos as Todo[];
    }
    catch (error) {
        console.error("Error finding todos:", error);
    }
    return [];
}

async function toggleTodoCompleted(todo_id: string, completed: boolean): Promise<Todo | null> {
    try {
        let filter = { todo_id: todo_id };
        let options: QueryOptions = { upsert: true, returnDocument: "after" };
        const todo = await TodoModel.findOneAndUpdate(filter, { completed }, options);
        return todo;
    }
    catch (error) {
        console.error("Error updating todo:", error);
    }
    return null;
}

async function insertTodo(todo_id: string,
    title: string,
    completed: boolean ,
    description: string ,
    created_at: Date ,
    updated_at: Date
) {
    try {
        await TodoModel.create({
            todo_id,
            title,
            completed,
            description,
            created_at,
            updated_at
        });
        
    }
    catch (error) {
        console.error("Error inserting todo:", error);
    }
    
}

export { findTodo, findAllTodos , toggleTodoCompleted,insertTodo};
