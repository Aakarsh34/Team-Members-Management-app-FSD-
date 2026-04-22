import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="home-page">
      <div className="home-overlay"></div>
      <div className="home-content">
        <div className="home-banner">TEAM BLUE</div>
        <h1>TEAM BLUE</h1>
        <p className="home-subtitle">Welcome to the BLUE Team Management</p>

        <div className="manage-box">
          <h2>Manage Team</h2>
          <div className="button-row">
            <Link to="/add" className="primary-button">
              Add Member
            </Link>
            <Link to="/view" className="secondary-button">
              View Members
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
