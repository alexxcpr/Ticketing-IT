import { Request, Response, NextFunction } from "express";
import { items, Item } from "../models/item";

export const createItem = (req:Request, res:Response, next:NextFunction) => {
    try {
        const { name } = req.body;
        const newItem: Item = { id: Date.now(), name};
        items.push(newItem);
        res.status(201).json(newItem);
    }
    catch (error) {
        next(error) // Ce face next(error)?
    }
}