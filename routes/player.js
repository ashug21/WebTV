// for playing trailers

const express = require("express");
const router = express.Router();

//Banner 

router.get('/dune' , (req,res) => {
    return res.render("Player/Banner/Dune");
});

router.get('/interstellar' , (req,res) => {
    return res.render("Player/Banner/Interstellar");
});

router.get('/inception' , (req,res) => {
    return res.render("Player/Banner/Inception");
});

router.get('/batman' , (req,res) => {
    return res.render("Player/Banner/Batman");
});

router.get('/joker' , (req,res) => {
    return res.render("Player/Banner/Joker");
});

router.get('/oppenheimer' , (req,res) => {
    return res.render("Player/Banner/Oppenheimer");
});

// English

router.get('/avatar2' , (req,res) => {
    return res.render("Player/English/Avatar2");
});
router.get('/evildead' , (req,res) => {
    return res.render("Player/English/Evildead");
});
router.get('/ford' , (req,res) => {
    return res.render("Player/English/Ford");
});
router.get('/fractured' , (req,res) => {
    return res.render("Player/English/Fractured");
});
router.get('/gladiator' , (req,res) => {
    return res.render("Player/English/Gladiator");
});
router.get('/godfather' , (req,res) => {
    return res.render("Player/English/Godfather");
});
router.get('/lifeofpi' , (req,res) => {
    return res.render("Player/English/Lifeofpi");
});
router.get('/logan' , (req,res) => {
    return res.render("Player/English/Logan");
});
router.get('/madmax' , (req,res) => {
    return res.render("Player/English/Madmax");
});
router.get('/parasite' , (req,res) => {
    return res.render("Player/English/Parasite");
});
router.get('/prestige' , (req,res) => {
    return res.render("Player/English/Prestige");
});
router.get('/prisoners' , (req,res) => {
    return res.render("Player/English/Prisoners");
});
router.get('/shawshank' , (req,res) => {
    return res.render("Player/English/Shawshank");
});
router.get('/thedeparted' , (req,res) => {
    return res.render("Player/English/Thedeparted");
});


// Hindi

router.get('/3idiots' , (req,res) => {
    return res.render("Player/Hindi/3Idiots");
});
router.get('/12' , (req,res) => {
    return res.render("Player/Hindi/12");
});
router.get('/animal' , (req,res) => {
    return res.render("Player/Hindi/Animal");
});
router.get('/bajrangi' , (req,res) => {
    return res.render("Player/Hindi/Bajrangi");
});
router.get('/bhag' , (req,res) => {
    return res.render("Player/Hindi/Bhag");
});
router.get('/bhool' , (req,res) => {
    return res.render("Player/Hindi/Bhool");
});
router.get('/dangal' , (req,res) => {
    return res.render("Player/Hindi/Dangal");
});
router.get('/drish' , (req,res) => {
    return res.render("Player/Hindi/Drish");
});
router.get('/pk' , (req,res) => {
    return res.render("Player/Hindi/Pk");
});
router.get('/sultan' , (req,res) => {
    return res.render("Player/Hindi/Sultan");
});
router.get('/super30' , (req,res) => {
    return res.render("Player/Hindi/Super30");
});
router.get('/tiger' , (req,res) => {
    return res.render("Player/Hindi/Tiger");
});
router.get('/uri' , (req,res) => {
    return res.render("Player/Hindi/Uri");
});
router.get('/war' , (req,res) => {
    return res.render("Player/Hindi/War");
});


// suspenceFul movies

router.get('/carry' , (req,res) => {
    return res.render("Player/Suspense/Carry");
});
router.get('/case39' , (req,res) => {
    return res.render("Player/Suspense/Case39");
});
router.get('/dev' , (req,res) => {
    return res.render("Player/Suspense/Dev");
});
router.get('/escape' , (req,res) => {
    return res.render("Player/Suspense/Escape");
});
router.get('/final' , (req,res) => {
    return res.render("Player/Suspense/Final");
});
router.get('/forgo' , (req,res) => {
    return res.render("Player/Suspense/Forgo");
});
router.get('/guilty' , (req,res) => {
    return res.render("Player/Suspense/Guilty");
});
router.get('/hung' , (req,res) => {
    return res.render("Player/Suspense/Hung");
});
router.get('/kill' , (req,res) => {
    return res.render("Player/Suspense/Kill");
});
router.get('/meg' , (req,res) => {
    return res.render("Player/Suspense/Meg");
});
router.get('/mirage' , (req,res) => {
    return res.render("Player/Suspense/Mirage");
});
router.get('/spli' , (req,res) => {
    return res.render("Player/Suspense/Spli");
});
router.get('/step' , (req,res) => {
    return res.render("Player/Suspense/Step");
});
router.get('/straw' , (req,res) => {
    return res.render("Player/Suspense/Straw");
});



// Blockbuster

router.get('/dont' , (req,res) => {
    return res.render("Player/Blockbuster/Dont");
});
router.get('/enola' , (req,res) => {
    return res.render("Player/Blockbuster/Enola");
});
router.get('/gray' , (req,res) => {
    return res.render("Player/Blockbuster/Gray");
});
router.get('/juman' , (req,res) => {
    return res.render("Player/Blockbuster/Juman");
});
router.get('/kabir' , (req,res) => {
    return res.render("Player/Blockbuster/Kabir");
});
router.get('/kalki' , (req,res) => {
    return res.render("Player/Blockbuster/Kalki");
});
router.get('/mission' , (req,res) => {
    return res.render("Player/Blockbuster/Mission");
});
router.get('/red' , (req,res) => {
    return res.render("Player/Blockbuster/Red");
});
router.get('/retr' , (req,res) => {
    return res.render("Player/Blockbuster/Retr");
});
router.get('/unca' , (req,res) => {
    return res.render("Player/Blockbuster/Unca");
});
router.get('/vani' , (req,res) => {
    return res.render("Player/Blockbuster/Vani");
});
router.get('/world' , (req,res) => {
    return res.render("Player/Blockbuster/World");
});
router.get('/zinda' , (req,res) => {
    return res.render("Player/Blockbuster/Zinda");
});
router.get('/animal' , (req,res) => {
    return res.render("Player/Hindi/Animal");
});





module.exports = router;