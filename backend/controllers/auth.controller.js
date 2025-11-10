import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Create Google OAuth client with your app's client ID
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * @desc Handle Google login
 * @route POST /api/auth/google
 * @access Public
 */
export const googleLogin = async (req, res) => {
  try {
    // Token received from frontend (Google login response)
    const { token } = req.body;
    // Verify the Google token to ensure it’s valid and issued for our client ID
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    // Extract user information (name, email, picture, etc.) from Google payload
    const payload = ticket.getPayload();
    // Optional: You can save or update the user in your database here
    const user = {
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
    };
    // Generate your own JWT token for maintaining session inside your app
    const appToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "1h", // Token valid for 1 hour
    });
    // Send token and user details to frontend
    res.json({ token: appToken, user });
  } catch (error) {
    console.error("Google login error:", error);
    res.status(401).json({ message: "Invalid Google token" });
  }
};
