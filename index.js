const cluster = require("node:cluster");  // used cluster to distribute loads on Cpu's.
const os = require("os");

const totalCpU = os.cpus().length;
if(cluster.isPrimary){

  for(let i = 0 ; i < totalCpU ; i++){
      cluster.fork();
  }
}
else{
  const path = require("path");
  const express = require("express");
  const mongoose = require("mongoose");
  const cookiePaser = require("cookie-parser");
  const {connectToMongoDB} = require('./connect');
  const app = express();
  const PORT = 4000;
  const fs = require("fs");

  const User = require("./models/user");




const mainRoutes = require("./routes/Main");
const userRoutes = require("./routes/User");
const movieRoutes = require("./routes/movies");
const seriesRoutes = require("./routes/series");
const helpRoutes = require("./routes/help");
const playerRoutes = require("./routes/player")


const {checkForAuthenticationCookie,} = require("./middlewares/authentication");



connectToMongoDB('mongodb://127.0.0.1:27017/WebTV').then(() => 
console.log("MongoDB connected"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.static('public'));

app.use('/content', express.static('content'));

app.set("view engine" , "ejs");
app.set("views" , path.resolve("./views"));


app.use(express.json());
app.use(express.urlencoded({extended : false}));
app.use(cookiePaser());
app.use(checkForAuthenticationCookie("token"));
app.use((req, res, next) => {
  res.locals.User = req.user;
  next();
});


app.get("/", (req, res) => {
  res.render("home",{ User: req.user });

});

const log = `${Date.now()}: New Request Recieved \n`;
fs.appendFile('log.txt' , log , (err,data)  => {
});


app.use('/',mainRoutes);
app.use('/user' , userRoutes);
app.use('/url' , movieRoutes);
app.use('/show' , seriesRoutes);
app.use('/help' , helpRoutes);
app.use('/player' , playerRoutes);



app.listen(PORT , () => 
console.log(`Port Listening at ${PORT}`));


}
