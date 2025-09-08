const mongoose = require("mongoose");

// async function connectDB() {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI);

//     const connection = mongoose.connection;

//     connection.on("connected", () => {
//       console.log("Connected to DB");
//     });

//     connection.on("error", (error) => {
//       console.log("DB connection failed in MongoDB: ", error);
//     });
//   } catch (error) {
//     console.log("DB connection failed: ", error);
//   }
// }

let isConnected = false;

async function connectDB() {
  if (isConnected) {
    console.log("Already connected to DB");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    isConnected = true;

    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("Connected to DB");
    });

    connection.on("error", (error) => {
      console.log("DB connection failed in MongoDB: ", error);
    });
  } catch (error) {
    console.log("DB connection failed: ", error);
  }
}

module.exports = connectDB;