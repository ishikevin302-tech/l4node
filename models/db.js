const express=require("express");
const mysql=require("mysql");
var router=express.Router();

const conn=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"nodejs"
})
conn.connect((err)=>{
    if(err)throw err
    else console.log("connected to database");
})
module.exports.regist=function(name,password,callback){
    var query ="INSERT INTO `students`(`name`,`password`) values ('" +   name +       "','" +     password +       "')";

    conn.query(query,callback);
    if(query){
        console.log("data inserted")
    }else{
        console.log("not inserted")
    }
}
module.exports.getAlluser = function (callback) {   
      var query = "select*from students";   
      conn.query(query, callback); 
    console.log(query); 
  };    

