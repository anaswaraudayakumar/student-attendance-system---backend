const mongoose = require ('mongoose')
const connectionString = process.env.DBCONNECTIONSTRING

mongoose.connect(connectionString).then(res=>{
    console.log("Database connection succesfull");
    
}).catch(error=>{
    console.log("Databasse connection failed");
    console.log(error);
    
    
})