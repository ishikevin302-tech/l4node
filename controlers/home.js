// var express=require("express")
// // Router-level middleware 
// var router=express.Router();

// router.get("/",(req,res)=>{
//     res.send("welcome again")
//     console.log(Date.now())
// });
// module.exports=router;


var express = require('express'); 
var router = express.Router();
 var bodyParser = require('body-parser');
  var path = require ('path'); 
 var db = require.main.require ('./models/db'); 
 router.use(bodyParser.urlencoded({extended : true})); 
 router.use(bodyParser.json()); 
 router.get('/',(req,res)=>{ 
 
    res.render('home');    });
     module.exports=router; 
