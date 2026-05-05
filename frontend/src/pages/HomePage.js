import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="home-page">
      <div className="home-overlay"></div>
      <div className="home-content">
        <div className="home-banner">CAMPUS CREW</div>
        <h1>Campus Crew Hub</h1>
        <p className="home-subtitle">Organize student profiles, projects, and achievements in one place</p>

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
