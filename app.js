var express=require("express")
var app=express();
var port=process.env.PORT||9000
var home=require("./controlers/home")
var data=require("./data")

app.use(express.json())
app.get("/data",(req,res)=>{
    res.send(data)
})

app.use('/', home) 
app.listen(port,(req,res)=>{
    console.log(`app is running port of ${port}`)
})