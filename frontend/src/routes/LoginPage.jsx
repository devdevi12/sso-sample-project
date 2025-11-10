import GoogleLoginButton from "../components/GoogleLoginButton";

const LoginPage = () => {
  return (
    <div className="page-container">
      <div className="login-card">
        <h1>Welcome to SSO Sample Project</h1>
        <p>Please login using your Google account.</p>
        {/* Render the Google login button */}
        <GoogleLoginButton />
      </div>
    </div>
  );
};

export default LoginPage;
