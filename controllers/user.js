const User = require("../models/user");

async function handleUserSignup(req, res) {
    try {
        const { FullName, Email, Password, ReEnterPassword } = req.body;

        // in case of missing fields
        if (!FullName || !Email || !Password || !ReEnterPassword) {
            return res.status(400).send("All fields are required");
        }

        if (Password !== ReEnterPassword) {
            return res.status(400).send("Passwords do not match");
        }

        await User.create({ FullName, Email, Password, ReEnterPassword });
        res.redirect("/?success=true");
    } catch (err) {
        // Catch duplicate email 
        if (err.code === 11000) {
            return res.status(400).send("Email already exists");
        }

        console.error(err);
        res.status(500).send("Something went wrong");
    }
}


// async function handleUserLogin(req,res) {
//     const {Email , Password} = req.body;
//     const user = await User.findOne({ Email, Password});

//     if(!user){
//         return res.render("login" , {
//             error : "Invalid User or Password",
//         });
//     }

//     return res.redirect("/");
// }



module.exports = {
    handleUserSignup
}