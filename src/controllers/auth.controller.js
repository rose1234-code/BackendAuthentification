const User = require("../models/Users");
const mailer = require("../../sendMail");
const { hash, compare } = require("../../utils/libs/bcrypt.lib");
const { generateToken } = require("../../utils/libs/jwt.lib");

const register = async (req, res) => {
  try {
    //1. verify if email  already exist in database
    const { userName, lastName, password, email } = req.body;
    const lowerEmail = email.toLowerCase();
    const findUser = await User.findOne({ email: lowerEmail });

    if (findUser) {
      return res.status(400).json({
        error: true,
        message: "User already exist please use another email",
      });
    }

    // 2.hash password: avec bcript on peut crypter et de decrypter le mot de passe
    // alors que on choisi juste de hacher  un mot de passe et il sera jamais dehacher

    const hashPassword = await hash(password);

    // 3.save in database
    const user = await User.create({
      userName,
      lastName,
      email: lowerEmail,
      password: hashPassword,
    });

    await mailer.send(
      user.email,
      "Bienvenue sur Rose Backend",
      `Bonjour ${user.userName}, Votre compte a été créé avec succès.Merci de votre inscription.`,
    );

    return res.status(201).json({
      error: false,
      message: "register successfully",
      data: {
        _id: user._id,
        userName: user.userName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: true,
      message: error?.message ?? "Internal server errir",
    });
  }
};

const login = async (req, res) => {
  try {
    // 1.verify if email exist in database
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({
        error: true,
        message: "Invalid email, please retry",
      });
    }
    // 2.compare database password with form password
    const verifyPassword = await compare(password, user.password);
    if (!verifyPassword) {
      return res.status(400).json({
        error: true,
        message: "Invalid credential password , please retry",
      });
    }
    // 3.generate token with user data
    const token = generateToken({
      _id: user._id,
      role: user.role,
    });
    // 4.send token to user
    return res.json({
      error: false,
      message: "Login Successfully",
      data: {
        token,
        user: {
          userName: user.userName,
          lastName: user.lastName,
          email: user.email,
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: true,
      message: error?.message ?? "Internal server error",
    });
  }
};

module.exports = { login, register };
