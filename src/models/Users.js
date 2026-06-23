const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    userName: {
      type: String,
      min: [3, "please enter a valid userName"],
      max: 250,
      required: true,
    },
    lastName:{
        type:String,
        min:3,
        max:250,
        required:true
    },
    email:{
        type:String,
        unique: true,
    } ,
    password: String,
    role:{
        type:String,
        enum:['user' , 'admin'],
        default:"user"
    }
  },
  { timestamps: true },
);

const User = model("user", userSchema);

module.exports = User;
