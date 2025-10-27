import TodoListItem from "components/todo-list-item";
import styles from "./index.module.css";
import {Todo} from "mongoose/todos/schema";
import { JSX } from "react";

interface PropsInterface {
    todos: Todo[];
}

const TodoList = (props: PropsInterface): JSX.Element => {
    return (
        <ul className={styles.root}>
            {props.todos.map((todo) => {
                return (
                    <li key={String(todo.todo_id)} className={styles.item}>
                        <TodoListItem
                            todo={todo}
                        />
                    </li>
                );
            })}
        </ul>
    );
};

export default TodoList;