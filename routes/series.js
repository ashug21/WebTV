const express = require("express");
const router = express.Router();

router.get('/you' , (req,res) => {
    return res.render("Series/American/you");
});


module.exports = router;