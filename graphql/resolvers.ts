import {
    findTodo,
    findAllTodos,
    insertTodo,
    toggleTodoCompleted
} from "../mongoose/todos/services";

import {Todo} from "../mongoose/todos/schema";
export const resolvers = {
    Query: {
        findTodo: async (_: any, args: { todo_id: string }): Promise<Todo> => {
            // forward as filter object expected by the service
            return await findTodo({ todo_id: args.todo_id });
        },
        findAllTodos: async (): Promise<Todo[] | []> => {
            return await findAllTodos();
        }
    }
};