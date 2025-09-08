// const UserModel = require("../models/UserModel");

// async function checkEmail(request, response) {
//   try {
//     const { email } = request.body;
//     const checkEmail = await UserModel.findOne({ email }).select("-password");

//     if (!checkEmail) {
//       response.status(400).json({
//         message: "User not exist",
//         error: true,
//       });
//     }

//     return response.status(200).json({
//       message: "Email verified..!",
//       success: true,
//       data: checkEmail,
//     });
//   } catch (error) {
//     response.status(500).json({
//       message: error.message || error,
//       error: true,
//     });
//   }
// }

// module.exports = checkEmail;

const UserModel = require("../models/UserModel");

async function checkEmail(request, response) {
  try {
    const { email } = request.body;
    const checkEmail = await UserModel.findOne({ email }).select("-password");

    if (!checkEmail) {
      return response.status(400).json({
        // 🔥 Added `return`
        message: "User not exist",
        error: true,
      });
    }

    return response.status(200).json({
      message: "Email verified..!",
      success: true,
      data: checkEmail,
    });
  } catch (error) {
    return response.status(500).json({
      // 🔥 Added `return` here too
      message: error.message || "Internal Server Error",
      error: true,
    });
  }
}

module.exports = checkEmail;
