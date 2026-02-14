const express=require("express");
const app=express();
const mysql=require('mysql')
const path=require("path")
const host="127.0.0.1"
const port=process.env.PORT||3000

const conn=mysql.createConnection({
host:"localhost",
user:"root",
password:"",
database:"school",
})
conn.connect((err)=>{
    if(err) throw err
    else console.log("database connected")
})

app.use((req,res,next)=>{
    console.log(`${req.method} ${req.path}`)
    next();
})
app.use(express.json());
app.use(express.static(path.join(__dirname,'/public')));

app.get("/index(.html)?",(req,res)=>{
    res.sendFile(path.join(__dirname,'views',"index.html"))
})
app.get("/",(req,res)=>{
    res.send("welcome");
})
app.get('/select',(req,res)=>{
const sel="SELECT*FROM users"(err,result)
})
app.listen(port,(req,res)=>{
    console.log(`app is running on port of ${port}`)
})