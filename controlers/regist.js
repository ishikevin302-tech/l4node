const express=require("express");
const mysql=require("mysql");
const bodyParser=require("body-parser");
var { check, validationResult } = require('express-validator'); 
var router=express.Router();

router.use(bodyParser.urlencoded({extended:true}));
router.use(bodyParser.json());
var db=require.main.require('./models/db');
router.get("/",function(req,res){
res.render('regist.ejs');
})

router.post("/",[check('name').notEmpty().isLength({min:8,max:30}).withMessage('pls,enter name'),check('password').notEmpty().withMessage("password required")],
function(req,res){
const errors=validationResult(req);
if(!errors.isEmpty()){
return res.status(422).json({errors:errors.array()})
}
db.regist(req.body.name,req.body.password)
}
)
module.exports=router;