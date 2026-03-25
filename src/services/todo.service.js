import * as todoModel from "../models/todo.models.js";

export async function getUserTodoService(userId){
    return await Todo.findAll({ where: {user_id: userId}, order: [["id", "ASC"]]});
}

export async function createUserTodoService(userId, task){
    if(!task || typeof task != "string"|| task.trim() === "")
    {
        // return res.status(400).json({error: "Task is Required"});
        throw new Error("Invalid Task");
}

    return await todoModel.createUserTodo({userId, task});
}

export async function toggleTodoById(userId,id){

    // const todo = todoModel.getTodoById(id);
    // if(!todo) {
    //     return null;
    // }


    return  await todoModel.toggleTodoById(userId, id);
}

export async function deleteById(id){
    const todos = await todoModel.getAllTodos();
    const todoIndex = todos.findIndex(t => t.id === id);

    if(todoIndex === -1){
        return null;
    }

    return await todoModel.deleteById(todoIndex);
}

export function getTodoById(id){
    return todoModel.getTodoById(id);
}

// export default {
//     getAllTodos,
//     createTodo,
//     toggleTodoById,
//     deleteById,
//     getTodoById
// };


