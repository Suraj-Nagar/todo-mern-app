import express from 'express';
import { Router } from "express";
import todo from '../model/todoModel.js';
const route = Router();


route.post('/', async (req, res) => {
    try {
        const { title } = req.body;

        if (!title)
            return res.status(400).json({ message: "title not found" });

        const newTodo = await todo.create({ title });

        res.status(201).json({
            message: "todo saved successfully",
            data: newTodo
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});


route.get('/', async (req, res) => {
    try {
        const todos = await todo.find();
        res.json(todos);
    } catch (error) {
        res.status(404).json(
            {
                message: error.message
            }
        )
    }
});

route.put("/:id", async (req, res) => {
    try {
        const updated = await todo.findByIdAndUpdate(req.params.id, req.body, {
            new: true
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


route.delete("/:id", async (req, res) => {
    try {
        await todo.findByIdAndDelete(req.params.id);
        res.json({ message: "Todo deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default route;