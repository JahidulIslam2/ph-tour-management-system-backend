import { Request, Response } from "express";
import app from "./server";


app.get("/",(req:Request, res:Response)=>{
res.status(200).json({message: "Welcome to tour management sys"})
})


export default app;

