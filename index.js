const express = require('express'); // imports library
const ConnectDB = require('./src/config/dbConnection');
const authRoute = require('./src/routes/authenticationRoutes');
const getUserRoutes = require('./src/routes/userProfileRoutes');
const productRoutes = require('./src/routes/productRoutes');
const orderRoutes = require('./src/routes/orderRoutes');

require("dotenv").config(); // imports env file


const app = express(); // create the server(express() creates appliction instance which act as server)

app.use(express.json())

const port = process.env.PORT;
ConnectDB();
app.use(express.json()); // middleware for incoming request

app.use("/users",authRoute); // middleware for user routes
app.use("/userdetails",getUserRoutes) // middleware for user profile routes
app.use("/products",productRoutes) // middleware for product routes
app.use("/orders",orderRoutes) // middleware for order routes

 app.get("/",(req,res)=>{
        res.end("Welcome to ecommerce-backend")
    });

 app.listen(port, ()=>{
        console.log("Server running in",port)
    });