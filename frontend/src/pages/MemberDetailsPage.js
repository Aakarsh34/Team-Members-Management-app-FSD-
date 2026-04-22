import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

function MemberDetailsPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/members/${id}`);
        setMember(response.data);
      } catch (err) {
        setError("Failed to fetch member details");
      } finally {
        setLoading(false);
      }
    };

    fetchMember();
  }, [id]);

  const hobbyList = useMemo(() => {
    if (!member || !member.hobbies) {
      return [];
    }

    return member.hobbies
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }, [member]);

  if (loading) {
    return (
      <div className="page-shell light-page">
        <p className="status-text">Loading member details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-shell light-page">
        <p className="status-text error-text">{error}</p>
      </div>
    );
  }

  if (!member) {
    return null;
  }

  return (
    <div className="page-shell light-page">
      <div className="details-card centered-details-card">
        {member.image ? (
          <img
            src={`http://localhost:5000/uploads/${member.image}`}
            alt={member.name}
            className="details-image"
          />
        ) : (
          <div className="details-placeholder">No Image</div>
        )}

        <h2 className="details-name">{member.name}</h2>
        <p className="details-subtitle centered-subtitle">
          {[member.degree, member.year].filter(Boolean).join(" - ")}
        </p>

        <div className="details-info">
          <p>
            <strong>Roll Number:</strong> {member.roll || "N/A"}
          </p>
          <p>
            <strong>Project:</strong> {member.project || "N/A"}
          </p>
          <p>
            <strong>Certificate:</strong> {member.certificate || "N/A"}
          </p>
          <p>
            <strong>Internship:</strong> {member.internship || "N/A"}
          </p>
          <p>
            <strong>About Your Aim:</strong> {member.aboutYourAim || "N/A"}
          </p>
          <div className="details-hobbies">
            <strong>Hobbies:</strong>
            <div className="tags-row">
              {hobbyList.length > 0 ? (
                hobbyList.map((hobby) => (
                  <span key={hobby} className="tag-chip">
                    {hobby}
                  </span>
                ))
              ) : (
                <span className="tag-chip empty-tag">No hobbies added</span>
              )}
            </div>
          </div>
        </div>

        <div className="details-actions">
          <Link to="/view" className="primary-button">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MemberDetailsPage;
