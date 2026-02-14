const express=require("express");
const  app=express();
const bodyParser=require("body-parser")
const mysql=require('mysql')
const ejs=require("ejs")
const port=process.env.PORT||8000
app.get("/",(req,res)=>{
    res.send(`app is running on port of ${port}`)
})
app.set("view engine","ejs");
app.use(bodyParser.urlencoded({ extended: true }));  
const conn=mysql.createConnection({
    host: "localhost",
  user: "root",
  password: "",
  database:"l4"
})
// select
app.get("/user",(req,res)=>{
    conn.query("SELECT*FROM users",(err,rows)=>{
        if(err)throw error
        else res.send(rows);
    })
  })
//   update 
  app.put("/put",(req,res)=>{
    conn.query("UPDATE users SET? WHERE id=6",{
        user_name:"kamamamamamamamamamamamam",
        password:21,
        email:"kamamam@gmail.com"
    })
    
  })
//   delete
app.delete("/delete",(req,res)=>{
    conn.query("DELETE FROM users WHERE id=7",(err)=>{
        if(err) throw err
        else console.log("data has been deleted")
    })
})
conn.connect((err)=>{
    if(err)throw err
    else console.log("you are connected")
    // post
    app.post("/api/data",(req,res)=>{
        conn.query("INSERT INTO users SET ?",{
            user_name:"bella",
            password:"2007",
            email:"bella@gmail.com"
        },
    (error)=>{
        if(error)throw error
        else console.log("data inserted");
    })
 
    })
    
})

app.listen(port,(req,res)=>{
    console.log(`app is running on port of http://localhost:${port}`)
})