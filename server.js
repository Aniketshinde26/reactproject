// require("dotenv").config();
// const express = require("express");
// const session = require("express-session");
// const cookieParser = require("cookie-parser");
// const authroutes = require("./routes/authroute");

// const app = express();

// // Middleware
// app.use(cookieParser());
// app.use(express.json());

// // Session Configuration
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET,
//     resave: false,
//     saveUninitialized: true,
//     cookie: { secure: false, httpOnly: true },
//   })
// );

// // Use Authentication Routes
// app.use("/auth", authroutes);

// app.get("/", (req, res) => {
//   res.send("Welcome to Google OAuth with Session!");
// });

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
