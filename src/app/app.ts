import { Request, Response, Router } from "express";
import express from "express";
import cors from "cors"
const app = express();
app.use(express.json());
app.use(cors());


//why import router here .. because we have to tell our app that which router we have to use in this app
// app.use('api/v1/',router)
app.get("/",(req:Request, res:Response)=>{
res.status(200).json({message: "Welcome to tour management sys"})
})


export default app;

