import { error } from "console";
import express from "express";
import {Server} from "http";
import mongoose from "mongoose";
import { promise } from "zod";
import { envVars } from "./config/env";


let server : Server;

const app = express();



    const startServer = async() => {
        console.log(envVars.NODE_ENV)
        try {
    await mongoose.connect("mongodb+srv://jahid:jahid@cluster0.pelmdaz.mongodb.net/tour-management-backend");

    server = app.listen(5000, ()=>{
        console.log("server is listening port 5000")
    })
}
    
 catch (error) {
    console.log(error)
}
    }

// if server have unhandle rejection Error . server doesn't shutdown suddenly. server shutdown gracefully and given this error message ...
// process.on("unhandledRejection",()=>{
//    server.close(()=>{
//         process.exit(1);
//     });

    
//     process.exit(1);
// });


// Promise.reject(new Error("I forgot to catch this Error...."))





// if server find signal termination sigterm from the cloud server like aws,and  from others hosting site for the shutdown this server after this . server doesn't shutdown suddenly. server shutdown gracefully and given this error message ...
// process.on("sigterm",()=>{
//     console.log("sigterm signal received... server shutting down");
//     if(server){server.close(()=>{
//         process.exit(1);
//     });
// }
    
//     process.exit(1);
// });



//this is sigint proccess to shutdown server.. this way site developer manually shutdown server for the any reason

// process.on("sigint",()=>{
//     console.log("sigint signal received... server shutting down");
//     if(server){server.close(()=>{
//         process.exit(1);
//     });
// }
    
//     process.exit(1);
// });


startServer();
export default app;