const mongoose = require("mongoose");

async function connectDb() {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DataBase is connected");
    }
    catch(error)
    {
        console.log("DataBase is not connected");
        console.log(error.message);
    }
    
}

module.exports = connectDb;