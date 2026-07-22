function Navbars() {
  return (
    <>
      {/* Sidebar */}
      <div className="sidebar">
        <h2>BGV Portal</h2>

        <ul>
          <li>🏠 Dashboard</li>
          <li>👨 Candidates</li>
          <li>📄 Documents</li>
          <li>📊 Reports</li>
          <li>👤 Profile</li>
          <li>🚪 Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Navbar */}
        <div className="navbar">
          <h2>Dashboard</h2>

          <div className="nav-right">
            <input
              type="text"
              placeholder="Search..."
              className="search-box"
            />

            <span className="user">
              Welcome HR 👤
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbars;