const express=require("express")
const mysql=require("mysql")
const dotenv=require("dotenv");

dotenv.config();
const app=express();

const conn=mysql.createConnection({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE
})

conn.connect(function (err){
    if(err) throw err
    console.log("connected to ",process.env.DB_DATABASE)
})

const PORT=process.env.PORT
app.listen(PORT,(req,res)=>{
    console.log("app is running");
})