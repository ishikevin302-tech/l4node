const express=require("express");
const mysql=require("mysql")
const ejs=require("ejs");
var path=require("path"); 
const bodyParser=require("body-parser");

const app=express();
var db=require('./models/db');
var reg=require('./controlers/regist');
var vie=require('./controlers/view');
// var del=require("./controlers/delete")


app.use(express.static("./public")); 
app.set('view engine','ejs');
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json())


app.get('/',(req,res)=>{
    res.render('home')
})
app.use("/regist",reg);
app.use("/view",vie);
// app.use("/delete",del)


const port=process.env.PORT||306
app.listen(port,(req,res)=>{
    console.log(`app is running on port of http://localhost:${port}`)
})