const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const fs = require("fs");

const app = express();
const PORT = 4000; // Your fixed port

// === MongoDB Connection ===
mongoose
  .connect("mongodb+srv://ashmeetsinghkalsi2003:Ashu2003@itemcluster.eokqhi1.mongodb.net/Users?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// === Import Models & Middleware ===
const User = require("./models/user");
const { checkForAuthenticationCookie } = require("./middlewares/authentication");

// === Import Routes ===
const mainRoutes = require("./routes/Main");
const userRoutes = require("./routes/User");
const movieRoutes = require("./routes/movies");
const seriesRoutes = require("./routes/series");
const helpRoutes = require("./routes/help");
const playerRoutes = require("./routes/player");

// === Express Setup ===
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static("public"));
app.use("/content", express.static("content"));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));

app.use((req, res, next) => {
  res.locals.User = req.user;
  next();
});

// === Routes ===
app.get("/", (req, res) => {
  res.render("home", { User: req.user });
});



// === Route Mounts ===
app.use("/", mainRoutes);
app.use("/user", userRoutes);
app.use("/url", movieRoutes);
app.use("/show", seriesRoutes);
app.use("/help", helpRoutes);
app.use("/player", playerRoutes);

// === Server Start ===
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
