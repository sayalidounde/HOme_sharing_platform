const express = require("express");
const app = express();
const user = require("./Router/user.js");
const post = require("./Router/post.js");
const session = require("express-session");



const sessionOptions ={
    secret: "mysupersecretstring", 
    resave:false, 
    saveUninitialized:true,
};

app.use(session(sessionOptions));

app.get("/register" ,(req,res) => {
    let {name = "sayali"} = req.query;
    req.session.name = name;
   res.redirect("/hello");
});

app.get("/hello" ,(req,res) => {
    res.send(`Hello ${req.session.name }`);
})

// app.get("/reqcount" , (req,res) => {
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count =1;
//     }
  
//     res.send(`You send a request ${req.session.count} times`);
// });





app.listen(3000, () =>{
    console.log("listening on port 3000");
});

