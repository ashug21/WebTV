const express = require("express");
const router = express.Router();


// Banner <!>
router.get('/interstellar' , (req,res) => {
    return res.render("Movies/Banner/interstellar");
});

router.get('/inception' , (req,res) => {
    return res.render("Movies/Banner/inception");
});

router.get('/joker' , (req,res) => {
    return res.render("Movies/Banner/joker");
});

router.get('/oppenheimer' , (req,res) => {
    return res.render("Movies/Banner/oppenheimer");
});

router.get('/dune' , (req,res) => {
    return res.render("Movies/Banner/dune");
});

router.get('/thebatman' , (req,res) => {
    return res.render("Movies/Banner/thebatman");
});

// </!>

// English 

router.get('/avatar2' , (req,res) => {
    return res.render("Movies/English/avatar2");
});

router.get('/evildead' , (req,res) => {
    return res.render("Movies/English/evildead");
});

router.get('/ford' , (req,res) => {
    return res.render("Movies/English/ford");
});

router.get('/fractured' , (req,res) => {
    return res.render("Movies/English/fractured");
});

router.get('/gladiator' , (req,res) => {
    return res.render("Movies/English/gladiator");
});

router.get('/logan' , (req,res) => {
    return res.render("Movies/English/logan");
});

router.get('/madmax' , (req,res) => {
    return res.render("Movies/English/madmax");
});

router.get('/godfather' , (req,res) => {
    return res.render("Movies/English/godfather");
});

router.get('/shawshank' , (req,res) => {
    return res.render("Movies/English/shawshank");
});

router.get('/lifeofpi' , (req,res) => {
    return res.render("Movies/English/lifeofpi");
});

router.get('/parasite' , (req,res) => {
    return res.render("Movies/English/parasite");
});

router.get('/prisoners' , (req,res) => {
    return res.render("Movies/English/prisoners");
});

router.get('/thedeparted' , (req,res) => {
    return res.render("Movies/English/thedeparted");
});

router.get('/prestige' , (req,res) => {
    return res.render("Movies/English/prestige");
});
// </!>

// Hindi


router.get('/3idiots' , (req,res) => {
    return res.render("Movies/Hindi/3idiots");
});

router.get('/12' , (req,res) => {
    return res.render("Movies/Hindi/12");
});

router.get('/animal' , (req,res) => {
    return res.render("Movies/Hindi/animal");
});

router.get('/bajrangi' , (req,res) => {
    return res.render("Movies/Hindi/bajrangi");
});

router.get('/bhag' , (req,res) => {
    return res.render("Movies/Hindi/bhag");
});

router.get('/bhool' , (req,res) => {
    return res.render("Movies/Hindi/bhool");
});

router.get('/dangal' , (req,res) => {
    return res.render("Movies/Hindi/dangal");
});

router.get('/drish' , (req,res) => {
    return res.render("Movies/Hindi/drish");
});

router.get('/pk' , (req,res) => {
    return res.render("Movies/Hindi/pk");
});

router.get('/sultan' , (req,res) => {
    return res.render("Movies/Hindi/sultan");
});

router.get('/super30' , (req,res) => {
    return res.render("Movies/Hindi/super30");
});

router.get('/tiger' , (req,res) => {
    return res.render("Movies/Hindi/tiger");
});

router.get('/uri' , (req,res) => {
    return res.render("Movies/Hindi/uri");
});

router.get('/war' , (req,res) => {
    return res.render("Movies/Hindi/war");
});

// </!>

// suspenceful movies


router.get('/carry' , (req,res) => {
    return res.render("Movies/Suspense/carry");
});

router.get('/case39' , (req,res) => {
    return res.render("Movies/Suspense/case39");
});

router.get('/dev' , (req,res) => {
    return res.render("Movies/Suspense/dev");
});

router.get('/escape' , (req,res) => {
    return res.render("Movies/Suspense/escape");
});

router.get('/final' , (req,res) => {
    return res.render("Movies/Suspense/final");
});

router.get('/forgo' , (req,res) => {
    return res.render("Movies/Suspense/forgo");
});

router.get('/guilty' , (req,res) => {
    return res.render("Movies/Suspense/guilty");
});

router.get('/hung' , (req,res) => {
    return res.render("Movies/Suspense/hung");
});

router.get('/kill' , (req,res) => {
    return res.render("Movies/Suspense/kill");
});

router.get('/meg' , (req,res) => {
    return res.render("Movies/Suspense/meg");
});

router.get('/mirage' , (req,res) => {
    return res.render("Movies/Suspense/mirage");
});

router.get('/spli' , (req,res) => {
    return res.render("Movies/Suspense/spli");
});

router.get('/step' , (req,res) => {
    return res.render("Movies/Suspense/step");
});

router.get('/straw' , (req,res) => {
    return res.render("Movies/Suspense/straw");
});

// </!>



// blockbuster

router.get('/dont' , (req,res) => {
    return res.render("Movies/blockbuster/dont");
});

router.get('/enola' , (req,res) => {
    return res.render("Movies/blockbuster/enola");
});

router.get('/gray' , (req,res) => {
    return res.render("Movies/blockbuster/gray");
});

router.get('/juman' , (req,res) => {
    return res.render("Movies/blockbuster/juman");
});

router.get('/kabir' , (req,res) => {
    return res.render("Movies/blockbuster/kabir");
});

router.get('/kalki' , (req,res) => {
    return res.render("Movies/blockbuster/kalki");
});

router.get('/mission' , (req,res) => {
    return res.render("Movies/blockbuster/mission");
});

router.get('/red' , (req,res) => {
    return res.render("Movies/blockbuster/red");
});

router.get('/retr' , (req,res) => {
    return res.render("Movies/blockbuster/retr");
});

router.get('/unca' , (req,res) => {
    return res.render("Movies/blockbuster/unca");
});

router.get('/vani' , (req,res) => {
    return res.render("Movies/blockbuster/vani");
});

router.get('/world' , (req,res) => {
    return res.render("Movies/blockbuster/world");
});

router.get('/zinda' , (req,res) => {
    return res.render("Movies/blockbuster/zinda");
});



module.exports = router;