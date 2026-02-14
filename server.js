const express=require("express")
const app=express();
const path=require("path")
const port=process.env.PORT||2007
app.use("/",express.static(path.join(__dirname,'/public')))
app.listen(port,()=>{
    console.log(`app is running on port of ${port}`)
})