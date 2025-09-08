const express = require("express");
const registerUser = require("../controller/registerUser");
const checkEmail = require("../controller/checkEmail");
const checkPassword = require("../controller/checkPassword");
const userDetails = require("../controller/userDetails");
const logout = require("../controller/logout");
const updateUserDetails = require("../controller/updateUserDetails");
const searchUser = require("../controller/searchUser");

const router = express.Router();

// create user Api
router.post("/register", registerUser);
// check user exists.
router.post("/email", checkEmail);
// check user Password
router.post("/password", checkPassword);
// login user details
router.get("/user-details", userDetails);
// logout user
router.get("/logout", logout);
// update user details
router.put("/update-user", updateUserDetails);
// search user
router.post("/search-user", searchUser);

module.exports = router;
