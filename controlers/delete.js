const express=require("express");
const router=express.Router();
const bodyParser=require("body-parser");

var path=require("path");

router.use(bodyParser.urlencoded({extended:true}));
router.use(bodyParser.json);

var db = require.main.require ('./models/db'); 

 router.get("/:id",function(req,res){    
     var id = req.params.id;     
     db.getUserbyId(id,function(err,result){ 
        res.render('delete.ejs',{result:result}); 
    }); 
});  
router.post("/:id",function(req,res){  
       var id = req.params.id;   
         db.deleteUser(id,function(err,result){ 
            if(!err)  res.redirect('/view');
            console.log(err);   
    }); 
 });  
 module.exports=router; 
