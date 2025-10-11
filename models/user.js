const mongoose = require("mongoose"); 
const { createHmac, randomBytes } = require("crypto");
const { createTokenForUser } = require("../services/authentication");
  
  const UserSchema = new mongoose.Schema({

    FullName: {
      type: String,
      maxlength: 50,
    },

    Email: {
        type: String,
        unique : true,
      },
      salt: {
        type: String,
      },
    Password: {
        type: String,
      },

    ReEnterPassword: {
        type: String,
      },

    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
      },
  },
{timestamps: true}
);


UserSchema.pre("save", function (next) {
  const user = this;

  if (!user.isModified("Password")) {
    return;
  }

  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt)
    .update(user.Password)
    .digest("hex");

  this.salt = salt;
  this.Password = hashedPassword;

  next();
});


UserSchema.static("matchPasswordAndGenerateToken",
  async function (Email, Password) {
    const user = await this.findOne({ Email });
    if (!user) throw new Error("User not found!");

    const salt = user.salt;
    const hashedPassword = user.Password;

    const userProvidedHash = createHmac("sha256", salt)
      .update(Password)
      .digest("hex");

    if (hashedPassword !== userProvidedHash)
      throw new Error("Incorrect Password");

    const token = createTokenForUser(user);
    return token;
  }
);
  
const User = mongoose.model("user", UserSchema)
module.exports = User