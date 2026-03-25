import pool from "../db/connection.js"
import Todo from "./Todo.js";

export async function getAllTodos(){
    // const [rows] = await pool.query ("SELECT * FROM todos;")
    // return rows;
    return await Todo.findAll({order: [["id", "ASC"]]});
}

let nextId = 3;

const todos = [
    {id:1, task:"Try to have fun with express", done:false},
    {id:2, task:"Buy eggs", done:false}
]


// function getAllTodos(){
//     return todos;
// }

export async function createUserTodo({userId, task}){
    // if(!task || typeof task != "string"|| task.trim() === "")
    // {
    //     // return res.status(400).json({error: "Task is Required"});
    //     throw new Error("Invalid Task");

    // }

    // const todo = {id : nextId++, task:task.trim(), done:false};
    // todos.push(todo);

    // return todo;

    // const [result] = await pool.query("INSERT INTO todos (task) VALUES(?);",[task]);

    // return {id: result.insertId, task, completed :false}

    // return await Todo.create({task});

    return await Todo.create({user_id: userId, task: task});


    }


export async function toggleTodoById(userId, id){
    // const todo = todos.find( t => t.id === id);

    // if(!todo) {
    //     return null;
    // }

    // todo.done = !todo.done;

    // return todo;

    // const [result] = await pool.query("UPDATE todos SET completed = completed WHERE id = ?;",[todo.id]);

    // return {
    //     id,
    //     task: result.task,
    //     completed: result.completed
    // }

    const todo = await Todo.findOne({where:{user_id: userId, id: id}});

    if(!todo) {
        return null;
    }

    todo.completed = !todo.completed;

    return await todo.save();
}

export async function deleteById(id){

    const todos = await getAllTodos();
    const todoIndex = todos.findIndex(t => t.id === id);

    // if(todoIndex === -1){
    //     return null;
    // }
    const [result] = await pool.query("DELETE FROM todos WHERE id = ?;",[todoIndex]);
    // return todos.splice(todoIndex,1)[0];
    return {
        id,
        task: result.task,
        completed: result.completed
    }
}

export async function getTodoById(id){
    // const todo = todos.find( t => t.id === id);
    // return {task: todo.task, done: todo.done};


    return await Todo.findByPk(id, {order: [["id", "ASC"]]});
}
