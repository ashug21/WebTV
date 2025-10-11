const express = require("express");
const router = express.Router();



router.get("/movies", (req, res) => {
    res.render("movies", { User: req.user });
  });

router.get("/shows", (req, res) => {
    res.render("shows", { User: req.user });
  });

router.get("/new", (req, res) => {
    res.render("new", { User: req.user });
  });



module.exports = router;