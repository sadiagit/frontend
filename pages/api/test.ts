import type {NextApiRequest, NextApiResponse} from "next";

import dbConnect from "../../middleware/db-connect";
import {TodoModel as Todos} from "../../mongoose/todos/model";
import {findAllTodos, findTodo, insertTodo, toggleTodoCompleted} from "../../mongoose/todos/services";

export default async function handler(
    req: NextApiRequest, res: NextApiResponse<any>
) {
    const connected = await dbConnect();    
    
   // res.status(200).json({message: connected ? "Database connected successfully" : "Database connection failed"});
    const todos = await findAllTodos();// insertTodo("3", "Test Todo", false, "This is a test todo", new Date(), new Date());

    res.status(200).json(todos);
}