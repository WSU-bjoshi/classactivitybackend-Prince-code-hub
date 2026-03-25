import { json } from "express";
import { getUserTodoService, createUserTodoService, toggleTodoById, deleteById, getTodoById } from "../services/todo.service.js";

let nextId = 3;

const todos = [
    {id:1, task:"Try to have fun with express", done:false},
    {id:2, task:"Buy eggs", done:false}
]


export async function listTodos(req,res){
    const todos = await getUserTodoService(req.user.id);
    res.json({count: todos.length, todos});
}

export async function createUserTodos(req,res){

    try{
    const {task} = req.body;
    const todo = await createUserTodoService(req.user.user_id, task);
    res.status(201).json({message:"Created", todo})
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
}

export async function getById(req,res){
    const id = Number (req.params.id);
    const todo = await getTodoById(id);
    


    if(!todo) return res.status(404).json ({error:"todo not found", id});
    res.json({
        task : todo.task,
        done : todo.completed
    });

}

export async function toggleTodo(req,res){
    const id = Number(req.params.id);
    const todo = await toggleTodoById(req.user.user_id,id);

    if(!todo){
        return res.status(400).json({error:"Todo not found"});
    }

    res.json({message:"Toggled",todo});

}

export async function deleteByIdC (req,res){
    const id = Number (req.params.id);
    const todo = await deleteById(id);

    if(!todo){
        return res.status(400).json({error:"Todo not found"});
    }

    res.json({message : "deleted sucessfully"})


}