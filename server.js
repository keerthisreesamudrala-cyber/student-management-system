require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDb = require("./db");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(studentRoutes);

connectDb();

const PORT = process.enev.PORT || 3000;

app.get("/",(req,res)=>{
    res.send("Welcome to Student Managment System");
})

app.listen(PORT,()=>{
    console.log("server is running")
})

