import Head from "next/head";
import type { GetStaticProps, InferGetStaticPropsType, NextPage } from "next";

import TodoList from "../components/todo-list";
import dbConnect from "../middleware/db-connect";
import { Todo, TodoSchema } from "../mongoose/todos/schema";
import { findAllTodos } from "../mongoose/todos/services";


const Home: NextPage<InferGetStaticPropsType<typeof getStaticProps>> = (props) => {
    const todos: Todo[] = JSON.parse(props.data?.locations);
    return (    
        <>
            <Head>
                <title>Todo App</title> 
                <meta name="description" content="A simple todo app built with Next.js and MongoDB" />
                <link rel="icon" href="/favicon.ico" />
            </Head> 
            <main>
                <div className="pageContainer">
                    <header className="pageHeader">
                        <h1>Todo List</h1>
                        <div className="subtle">Manage your tasks</div>
                    </header>

                    <TodoList todos={todos} />
                </div>
            </main>
        </>
    );
};

 export const getStaticProps: GetStaticProps = async () => {
    let todos: Todo[] | [];
    try {
        await dbConnect();
        todos = await findAllTodos();
    } catch (err: any) {
        return {notFound: true};
    }
   return {
        props: {
            data: {locations: JSON.stringify(todos)},
        },
    };
};
export default Home;