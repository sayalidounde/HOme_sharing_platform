const express = require("express");
const router = express.Router();

//index route
router.get("/" ,(req,res) => {
    res.send("I am an index route of post..!");
});

//show route 
router.get("/:id" ,(req,res) => {
   
    res.send("I am a show route for post with id");
});

//post route
router.post("/" ,(req,res) => {
    res.send("I am a post route for posts");
});

//delete route
router.delete("/:id" ,(req,res) => {
    res.send("I am a delete route for post with id");
});

module.exports = router;