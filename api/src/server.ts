import express, {type Application } from "express";
import router from "./router/router";
import ExceptionHandlingMiddleware from "./middleware/ExceptionHandlingMiddleware";
import "./config/MongoConfig";
import cors,{CorsOptions} from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app: Application = express()  

const allowedOrigins = ["http://localhost:5173", "http://localhost:3000"]
const corsOptions : CorsOptions={

    origin:function(origin,cb){
        if(!origin || allowedOrigins.includes(origin)){
            return cb (null ,true);
        }
        else{
            return cb (new Error ("Not allowed by CORS"));
        }
    },

    methods:["GET" ,"POST","PUT", "PATCH","DELETE"],
    credentials:true
}

app.use(cors(corsOptions))
app.use(helmet());
const limiter = rateLimit({
    windowMs:6000,
    limit:30
})
app.use(limiter)



const PORT = 9005 
app.use(express.json());

app.use("/api/v1" , router);

// 404 
app.use("/" , ( _req , _res , next) => { 
    next({
        code: 404 ,
        message: "Route/path does not exist"
    })
})

app.use(ExceptionHandlingMiddleware) 

app.listen(PORT ,'localhost',(err)=>{ 
    if(!err){ 
    console.log(`Server is running on url http://localhost:${PORT}`)
    console.log(`Press CTRL+C to discontinuous server`) 
}
})  



