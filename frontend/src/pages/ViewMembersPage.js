import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function ViewMembersPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await axios.get("http://localhost:5000/members");
        setMembers(response.data);
      } catch (err) {
        setError("Failed to fetch team members");
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  return (
    <div className="page-shell light-page">
      <div className="page-topbar">
        <Link to="/" className="back-link">
          Back Home
        </Link>
      </div>

      <div className="page-heading center-heading">
        <h2>MEET OUR AMAZING TEAM</h2>
      </div>

      {loading ? <p className="status-text">Loading members...</p> : null}
      {error ? <p className="status-text error-text">{error}</p> : null}

      {!loading && !error ? (
        <div className="members-grid">
          {members.map((member) => (
            <div className="member-card" key={member._id}>
              {member.image ? (
                <img
                  src={`http://localhost:5000/uploads/${member.image}`}
                  alt={member.name}
                  className="member-card-image"
                />
              ) : (
                <div className="member-card-placeholder">No Image</div>
              )}

              <div className="member-card-content">
                <h3>{member.name}</h3>
                <p>Roll Number: {member.roll || "N/A"}</p>
                <button
                  type="button"
                  className="primary-button small-button view-details-button"
                  onClick={() => navigate(`/member/${member._id}`)}
                >
                  VIEW DETAILS
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default ViewMembersPage;
