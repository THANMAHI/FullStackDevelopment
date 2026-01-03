const express = require("express");

const app = express();

const FirstRoute = require('./Routes/firstRouter.js');

app.use("/",FirstRoute);

app.listen(9000, ()=>{
    console.log("Server started at port 9000");
})