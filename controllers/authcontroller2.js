require("dotenv").config();
const oauth2Client = require("../config/googleAuth");
const User2 = require("../models/User2");

const loginWithGoogle = (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: ["profile", "email"],
    prompt: "consent",
  });
  res.redirect(url);
};

const googleAuthCallback = async (req, res) => {
  try {
    const { code } = req.query;
    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    // Get user info
    const userInfo = await oauth2Client.request({ url: "https://www.googleapis.com/oauth2/v2/userinfo" });

    const { id: googleId, email } = userInfo.data;

    // Store or update user in database
    let user = await User2.findOne({ where: { googleId } });

    if (user) {
      await user.update({
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
      });
    } else {
      user = await User2.create({
        googleId,
        email,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
      });
    }

    // Store only user ID in session
    req.session.user = { id: user.id };

    res.redirect("/swagger");
  } catch (error) {
    console.error("Error during authentication:", error);
    res.status(500).json({ success: false, message: "Authentication failed" });
  }
};

const refreshAccessToken = async (req, res) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    // Get user from database
    const user = await User2.findByPk(req.session.user.id);
    if (!user || !user.refreshToken) {
      return res.status(400).json({ success: false, message: "No refresh token found" });
    }

    // oauth2Client.setCredentials({ refresh_token: user.refreshToken });
    // const { credentials } = await oauth2Client.refreshAccessToken();

    // // Update user in database
    // await user.update({ accessToken: credentials.access_token });

    // res.json({
    //   success: true,
    //   access_token: credentials.access_token,
    // });


    oauth2Client.setCredentials({ refresh_token: user.refreshToken });

    const { token } = await oauth2Client.getAccessToken();

    // Update user in database
    await user.update({ accessToken: token });

    res.json({
      success: true,
      access_token: token,
    });

  } catch (error) {
    console.error("Error refreshing token:", error);
    res.status(500).json({ success: false, message: "Failed to refresh token" });
  }
};

const getSessionUser = async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ success: false, message: "Not authenticated" });
  }

  // Get user from database
  const user = await User2.findByPk(req.session.user.id);
  if (!user) {
    return res.status(401).json({ success: false, message: "User not found" });
  }

  res.json({
    success: true,
    message: "User authenticated",
    email: user.email,
    access_token: user.accessToken,
    refresh_token: user.refreshToken,
  });
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Failed to log out" });
    }
    res.json({ success: true, message: "Logged out successfully" });
  });
};

module.exports = { loginWithGoogle, googleAuthCallback, refreshAccessToken, logout, getSessionUser };
