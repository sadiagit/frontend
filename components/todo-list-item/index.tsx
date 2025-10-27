import Link from "next/link";
import style from "./index.module.css";
import { Todo } from "mongoose/todos/schema";
import { JSX, useState } from "react";

interface TodoListItemProps {   
   todo: Todo;
}

const TodoListItem= (props: TodoListItemProps): JSX.Element => {
    const todo = props.todo;
    const [completed, setCompleted] = useState<boolean>(Boolean(todo.completed));

    function toggleLocal() {
        setCompleted((c) => !c);
    }

    return (
        <div className={style.root}> 
            <div className={style.content}>
                <div className={style.headerRow}>
                    <input
                        type="checkbox"
                        checked={completed}
                        onChange={toggleLocal}
                        aria-label={completed ? "Mark as pending" : "Mark as completed"}
                    />
                    <h3>
                        <Link href={`/todos/${todo.todo_id}`}>
                            {String(todo.title)}
                        </Link>
                    </h3>
                </div>
                <p>
                    {String(todo.description)}
                </p>
               
                {!completed && (
                    <button className={style.markButton} onClick={() => setCompleted(true)}>
                        Mark complete
                    </button>
                )}
            </div>
        </div>
    );
} 
export default TodoListItem;  
            