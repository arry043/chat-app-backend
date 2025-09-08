const UserModel = require("../models/UserModel");
const bcryptjs = require("bcryptjs");

async function registerUser(request, response) {
  try {
    const { name, email, password, profile_pic } = request.body;

    const checkEmail = await UserModel.findOne({ email }); // {data} || null

    if (checkEmail) {
      return response.status(400).json({
        message: "Email already exist.",
        error: true,
      });
    }

    // password into hashed form
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);
    const payload = {
      name,
      email,
      password: hashedPassword,
      profile_pic,
    }

    const user = new UserModel(payload);
    const userSave = await user.save();

    return response.status(200).json({
      message: "Registered successfully.",
      data: userSave,
      succeses: true,
    })
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
    });
  }
}


module.exports = registerUser