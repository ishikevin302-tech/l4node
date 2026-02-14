const express=require("express");
const app=express();
const errorHandler=(err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).send("something went wrong");
};
app.use((req,res,next)=>{
    throw new Error("something broke");
}
)
app.use(errorHandler);
app.get('/',(req,res)=>{
    res.send("hi my freind")
})
// logging
const logger = (req, res, next) => {    console.log(` 
    ${req.method}  
    ${req.url}      
    ${req.ip}`);      
      next();  
};  
console.log(logger)
app.listen(2000,(req,res)=>{
    console.log("app is running on port of 2000")
})
