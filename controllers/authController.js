const bcrypt = require("bcryptjs"); 
const jwt = require("jsonwebtoken");
const User = require("../models/Users");
const RefreshToken = require("../models/RefreshToken");  
require("dotenv").config();

exports.register = async (req, res) => {
  try {
    console.log("Received Register Request:",req.body);
    const { username, password } = req.body;

    if(!username || !password){
      return res.status(400).json({error:"Username and password are required"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });

    res.status(201).json({ message: req.t("User registered successfully"), user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: req.t("login_error") });
    }
    

    const accessToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN,
    });

    const refreshToken = jwt.sign({ userId: user.id }, process.env.JWT_REFRESH_SECRET, {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    });

    await RefreshToken.create({  
      userId: user.id,
      token:refreshToken,
      expiresAt: new Date(Date.now() + parseInt(process.env.JWT_REFRESH_EXPIRES_IN) * 1000),
    });

    res.json({ message: req.t("login_success"), accessToken, refreshToken, userId:user.id,});  
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(403).json({ error: "Refresh token is required" });
    }

    // Verify the refresh token
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
      return res.status(403).json({ error: "Invalid or expired refresh token" });
    }

    // Check if refresh token exists in the database
    const storedRefreshToken = await RefreshToken.findOne({
      where: { token: refreshToken },
    });

    if (!storedRefreshToken) {
      return res.status(403).json({ error: "Invalid refresh token" });
    }

    // Generate a new access token
    const newAccessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN }
    );

    // Generate a new refresh token
    // const newRefreshToken = jwt.sign(
    //   { userId: decoded.userId },
    //   process.env.JWT_REFRESH_SECRET,
    //   { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN }
    // );

    // Replace the old refresh token in the database
    // await storedRefreshToken.update({
    //   token: newRefreshToken,
    //   expiresAt: new Date(Date.now() + parseInt(process.env.JWT_REFRESH_EXPIRES_IN) * 1000),
    // });

    res.json({ accessToken: newAccessToken,});
  } catch (error) {
    console.error("Refresh Token Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};



exports.logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: "Refresh token is required" });
    }

    await RefreshToken.destroy({ where: { token: refreshToken } });

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
