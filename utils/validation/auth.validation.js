const Joi = require("joi");
const { BaseVerify } = require("../validation/base.validation");

const register = (req, res, next) => {
  try {
    const {
      error,
      value = null,
      data,
    } = BaseVerify(req.body, {
      userName: Joi.string().min(3).max(30).required(),
      lastName: Joi.string().min(3).max(30).required(),
      password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")),
      repeat_password: Joi.ref("password"),
      email: Joi.string().email().required(),
      role: Joi.string().valid("user", "admin").required,
    });

    if (error) {
      return res.status(422).json({
        error: true,
        message: "Form validation error",
        data,
      });
    }

    res.body = value;
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: true,
      message: "Internal server error",
    });
  }
};

const login = (req, res, next) => {
  try {
    const {
      error,
      value = null,
      data,
    } = BaseVerify(req.body, {
      password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")),
      email: Joi.string().email().required(),
    });

    if (error) {
      return res.status(422).json({
        error: true,
        message: "Form validation error",
        data,
      });
    }

    res.body = value;
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: true,
      message: "Internal server error",
    });
  }
};

module.exports = { login, register };
