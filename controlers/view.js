var express = require('express'); 
var router = express.Router(); 
var bodyParser = require('body-parser'); 
var path = require ('path'); 
 
var db = require.main.require ('./models/db'); 
 
router.use(bodyParser.urlencoded({extended : true})); 
router.use(bodyParser.json());  
 router.get('/',function(req,res){    
     db.getAlluser(function(err,result){   
        console.log(result)     
         res.render('view',{result:result}); 
        console.log(result); 
 
    }); 
    
});  
 module.exports=router; 
