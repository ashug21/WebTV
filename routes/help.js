const express = require("express");
const router = express.Router();


router.get('/termsofuse' , (req,res) => {
    return res.render("termsofuse");
});


module.exports = router;