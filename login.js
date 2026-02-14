const express = require("express");  
const session = require("express-session");  
const bodyParser = require("body-parser");  
const bcrypt = require("bcrypt");  
const mysql = require("mysql");  
const path = require("path");  
const alert=require("alert")
const app = express();  
const port = 3;  

// Middleware  
app.use(bodyParser.urlencoded({ extended: true }));  
app.use(session({  
    secret: "mySecret", // Change this to a more secure key in production  
    resave: false,  
    saveUninitialized: false,  
}));  

app.set("view engine", "ejs");  
app.set("public",path.join(__dirname,"public"))
app.set("views", path.join(__dirname, "views"));  

// MySQL Database Connection  
const con = mysql.createConnection({  
    host: "localhost",  
    user: "root",  
    password: "",  
    database: "kevine"  
});  

// Connect to the database  
con.connect(err => {  
    if (err) throw err;  
    console.log("Connected to MySQL database.");  
});  

// Render Home Page  
app.get("/", (req, res) => {  
    res.render("login");  
});  

// Render Registration Page  
app.get("/register", (req, res) => {  
    res.render("register");  
});  

// Handle User Registration  
app.post("/register", (req, res) => {  
    const { name, username, password } = req.body;  

    // Hash the password  
    bcrypt.hash(password, 10, (err, hashedPassword) => {  
        if (err) throw err;  

        // Insert user into database  
        const query = "INSERT INTO customers (name, username, password) VALUES (?, ?, ?)";  
        con.query(query, [name, username, hashedPassword], (err) => {  
            if (err) {  
                console.error(err);  
                return res.send("Error registering user.");  
            }  
            res.redirect("/login");  
            console.log(username +"new user register");
        });  
    });  
});  

// Render Login Page  
app.get("/login", (req, res) => {  
    res.render("login");  
});  

// Handle User Login  
app.post("/login", (req, res) => {  
    const { username, password } = req.body;  

    // Find user in the database  
    const query = "SELECT * FROM customers WHERE username = ?";  
    con.query(query, [username], (err, results) => {  
        if (err) throw err;  

        if (results.length > 0) {  
            const user = results[0];  
            
            // Compare entered password with hashed password  
            bcrypt.compare(password, user.password, (err, isMatch) => {  
                if (err) throw err;  

                if (isMatch) {  
                    req.session.user = { id: user.id, name: user.name };  
                    res.redirect("/dashboard"); 
                    console.log(username+"  is lodged in")
                } else {  
                    res.send("Invalid username or password");  
                }  
            });  
        } else {  
            res.send( `  <script>
                alert("Hello! user not found");
                window.location.href = "/register"; // Redirect after alert
            </script>`);  
        }  
    });  
});  

// Render Dashboard Page  
app.get("/dashboard", (req, res) => {  
    if (req.session.user) {  
        res.render("dashboard", { user: req.session.user });  
    } else {  
        res.redirect("/login");  
    }  
});  

// Logout Route  
app.get("/logout", (req, res) => {  
    req.session.destroy(err => {  
        if (err) {  
            return res.redirect("/dashboard");  
        }  
        res.redirect("/login");  
    });  
});  

// Start the server  
app.listen(port, () => {  
    console.log(`Server is running at http://localhost:${port}`);  
});