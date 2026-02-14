const express=require("express");
const app=express();
const port=process.env.PORT||121

app.use(express.json());
const data=[
    {id:1,name:"kevin"},
    {id:2,name:"celestin"}
]
app.post("/users/data",(req,res)=>{
    const dat={
    id: data.length+1,
    name:req.body.name
    };
    data.push(dat);
    res.send(dat);
    });
    
app.get("/users/data/:id",(req,res)=>{
    res.send(req.params.id);
    
})
app.get("/users/data",(req,res)=>{
    res.send(data)
})
app.listen(port,(req,res)=>{
    console.log(`app is running on port of ${port}`)
})