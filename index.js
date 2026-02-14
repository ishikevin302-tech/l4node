const express = require("express");  
const app = express();  
const ejs = require("ejs");  
const bodyParser = require("body-parser");  
const mysql = require("mysql");  
const path = require("path"); // Import path module  

// Middleware to serve static files  
app.use(express.static(path.join(__dirname, 'public')));  

const port =process.env.PORT||2000;

app.set("view engine", "ejs");  
app.use(bodyParser.urlencoded({ extended: true }));  

// MySQL connection  
var con = mysql.createConnection({  
  host: "localhost",  
  user: "root",  
  password: "", 
  database: "kevine"  
}); 

con.connect(function (err) {  
  if (err) throw err;  
  console.log("Database connected");  
});  

// Redirect to read  
app.get("/", (req, res) => {  
  res.render("hom");  
});  

// Insert route  
app.get("/insert", (req, res) => {  
  res.render("insert");  
});  

app.post("/insert", (req, res) => {  
  const { name, password } = req.body;  
  const insertQuery = "INSERT INTO customers(name, password) VALUES (?, ?)";  
  
  con.query(insertQuery, [name, password], (err, result) => {  
    if (err) {    
      console.log(err);  
      // Consider sending a friendly error message back rather than rendering the error  
      return res.status(500).send("Error inserting data");  
    }  
    console.log("Data has been inserted");  
    res.redirect("/read");  
  });  
});  

// Read route  
app.get("/read", (req, res) => {  
  const selectQuery = "SELECT * FROM customers";  

  con.query(selectQuery, (err, result) => {  
    if (err) throw err;  
    res.render("read", { data: result });  
  });  
});  

// Delete route  
app.get("/read/:id", (req, res) => {  
  const delQuery = "DELETE FROM customers WHERE id = ?";  
  const id = req.params.id;  

  con.query(delQuery, [id], (err) => {  
    if (err) throw err;  
    res.redirect("/read");  
  });  
});  

// Update route to get the update form  
app.get("/update/:id", (req, res) => {  
  const updQuery = "SELECT * FROM customers WHERE id = ?";  
  
  con.query(updQuery, [req.params.id], (err, result) => {  
    if (err) throw err;  
    res.render("update", { data: result });  
  });  
});  

// Post update route  
app.post("/update", (req,res) => {  
 

  const {name,password,id} = req.body;  
  const upda="UPDATE `customers` SET name=?,password=? WHERE id=?";  
  
  con.query(upda, [name,password,id], (err,result) => {  
    if (err) {  
      console.log(err);  
      // Consider sending a friendly error message back rather than rendering the error  
      return res.status(500).send("Error inserting data");  
    }  
    console.log("Data has been updated");  
    res.redirect("/read");  
  });  
});  

// Start the server  
// app.listen(port, '192.168.1.182', () => {
//   console.log(`Server running at http://192.168.1.182:${port}`);
// });

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});