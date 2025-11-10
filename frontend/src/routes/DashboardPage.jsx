const DashboardPage = () => {
  // Get our app's JWT token from local storage
  const token = localStorage.getItem("token");

  // If no token found → user not logged in → redirect to login page
  if (!token) {
    window.location.href = "/";
    return null;
  }

  return (
    <div className="dashboard">
      <div className="page-container">
        <div className="login-card">
          <h1>Welcome to your Dashboard</h1>
          {/* Logout button clears token and redirects to login */}
          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
