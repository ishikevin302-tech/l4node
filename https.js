const express=require("express");
const app=express();
app.get('/',(req,res,next)=>{
    const data=abc();
    if(!data){
        return next(new Error(`error returning data`))
    }
    res.status(200).json({
        message:'data success returned',data
    })
})
app.use((error,req,res,next)=>{
    console.log(error.stack);
    res.status(500).json({
        message:"something went wrong",
    })
})
app.listen(1200,(req,res)=>{
    console.log("app is running")
})