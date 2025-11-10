import apiClient from "../utils/apiClient";

/**
 * @desc Handles Google login after user clicks 'Sign in with Google'
 * @param {object} credentialResponse - Response from Google SDK containing user token
 */
export const handleGoogleLogin = async (credentialResponse) => {
  try {
    // Send Google ID token to backend for verification
    const res = await apiClient.post("/auth/google", {
      token: credentialResponse.credential,
    });
    // If backend verifies successfully, it returns our app's JWT token
    // Save the JWT token in session storage for future authenticated requests
    sessionStorage.setItem("token", res.data.token);
    // Redirect user to dashboard
    window.location.href = "/dashboard";
  } catch (err) {
    console.error("Login failed:", err);
  }
};
