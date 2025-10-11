const express = require("express");
const router = express.Router();
const User = require("../models/user");
const {handleUserSignup} = require("../controllers/user");



router.get('/signup' , (req,res) => {
    return res.render("signup");
});

router.get('/login' , (req,res) => {
    return res.render("login");
});


// router.post('/login' , handleUserLogin);

let Loading = false;

router.post("/login", async (req, res) => {
  Loading = true
    const { Email, Password } = req.body;
    try {
      const user = await User.findOne({ Email, Password});
      const token = await User.matchPasswordAndGenerateToken(Email, Password);
      return res.cookie("token", token).redirect("/");
    }
    catch (error) {
      return res.render("signup", 
        {
        error: "Incorrect Email or Password",
      });
    }

    
  });


router.get("/logout", (req, res) => {
    res.clearCookie("token").redirect("/");
    res.status(200).send("Logged out");
    
  });

router.post('/signup' ,handleUserSignup );




module.exports = router;