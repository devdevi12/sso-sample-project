import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { handleGoogleLogin } from "../services/auth.service";

const GoogleLoginButton = () => {
  // Get Google Client ID from environment variable (.env)
  const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;

  return (
    // GoogleOAuthProvider initializes Google login system using your Client ID
    <GoogleOAuthProvider clientId={clientId}>
      {/* GoogleLogin is the actual Google Sign-In button */}
      <GoogleLogin
        // When login is successful, Google sends a credential (token)
        onSuccess={(credentialResponse) =>
          handleGoogleLogin(credentialResponse) // Send that token to our backend
        }
        // If login fails, log the error
        onError={() => console.error("Google Login Failed")}
      />
    </GoogleOAuthProvider>
  );
};

export default GoogleLoginButton;
