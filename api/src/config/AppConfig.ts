
import {config} from 'dotenv';
config();

export const MongodbConfig: Record<string,string> ={
    url:process.env.MONGODB_URL as string ,
    // dbName:process.env.MONGODB_DBNAME as string
} 

export const JwtSecret = process.env.JWT_SECRET ;



