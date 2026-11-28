import mongoose from 'mongoose';
import { MongodbConfig } from './AppConfig';
import dns from 'dns';
dns.setServers(['8.8.8.8']);

(async()=>{
    try{
        await mongoose.connect(MongodbConfig.url,{
            // dbName:MongodbConfig.dbName,
            autoCreate:true,
            autoIndex:true 
        });
        console.log("**Mongodb Connected Successfully**");

    }
    catch(exception){
        console.log("******************");
        console.log(exception);
        console.log("***Mongodb Connection Error***");
        process.exit(1);
    }

})(); 


