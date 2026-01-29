const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn ,isReviewAuthor} = require("../middleware.js");

const reviewControllers = require("../controllers/reviews.js");


//post route
router.post("/" ,
    isLoggedIn
    ,validateReview 
    ,wrapAsync(reviewControllers.createReview));

//delete review
router.delete("/:reviewId", 
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewControllers.deleteReview));

module.exports = router;    