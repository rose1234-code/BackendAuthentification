const jwt = require("jsonwebtoken");
const PRIVATE_KEY = process.env.JWT_SECRET;

const generateToken = (data) => {
  try {
    return jwt.sign(data, PRIVATE_KEY);
  } catch (error) {
    console.error(error)
    throw new Error("Generate token error :", error);
  }
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, PRIVATE_KEY);
  } catch (error) {
    console.error("verify token error", error);
    return false;
  }
};

module.exports = { generateToken, verifyToken };
