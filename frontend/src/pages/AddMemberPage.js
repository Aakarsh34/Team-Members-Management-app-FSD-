import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const initialState = {
  name: "",
  roll: "",
  year: "",
  degree: "",
  project: "",
  hobbies: "",
  certificate: "",
  internship: "",
  aboutYourAim: "",
  image: null
};

function AddMemberPage() {
  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileLabel, setFileLabel] = useState("Browse... No file selected");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    if (files) {
      const file = files[0] || null;
      setFormData((current) => ({
        ...current,
        [name]: file
      }));
      setFileLabel(file ? `Browse... ${file.name}` : "Browse... No file selected");
      return;
    }

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    if (!formData.name.trim()) {
      setMessage("Name field must not be empty.");
      setMessageType("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("roll", formData.roll);
      payload.append("year", formData.year);
      payload.append("degree", formData.degree);
      payload.append("project", formData.project);
      payload.append("hobbies", formData.hobbies);
      payload.append("certificate", formData.certificate);
      payload.append("internship", formData.internship);
      payload.append("aboutYourAim", formData.aboutYourAim);

      if (formData.image) {
        payload.append("image", formData.image);
      }

      await api.post("/members", payload, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setMessage("Member added successfully.");
      setMessageType("success");
      event.target.reset();
      setFormData(initialState);
      setFileLabel("Browse... No file selected");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to add member.");
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell light-page">
      <div className="page-topbar">
        <Link to="/" className="back-link">
          Back Home
        </Link>
      </div>

      <div className="form-wrapper">
        <div className="page-heading center-heading">
          <h2>Add Team Member</h2>
        </div>

        {message ? (
          <p className={`form-message ${messageType === "success" ? "success-text" : "error-text"}`}>
            {message}
          </p>
        ) : null}

        <form className="member-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Roll Number</span>
              <input
                type="text"
                name="roll"
                value={formData.roll}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Year</span>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Degree</span>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
              />
            </label>

            <label className="full-width">
              <span>About Project</span>
              <textarea
                name="project"
                value={formData.project}
                onChange={handleChange}
                rows="4"
              />
            </label>

            <label className="full-width">
              <span>Hobbies</span>
              <input
                type="text"
                name="hobbies"
                value={formData.hobbies}
                onChange={handleChange}
                placeholder="comma separated"
              />
            </label>

            <label>
              <span>Certificate</span>
              <input
                type="text"
                name="certificate"
                value={formData.certificate}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Internship</span>
              <input
                type="text"
                name="internship"
                value={formData.internship}
                onChange={handleChange}
              />
            </label>

            <label className="full-width">
              <span>About Your Aim</span>
              <textarea
                name="aboutYourAim"
                value={formData.aboutYourAim}
                onChange={handleChange}
                rows="4"
              />
            </label>

            <label className="full-width file-field">
              <span>Profile Photo</span>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
              />
              <small>{fileLabel}</small>
            </label>
          </div>

          <div className="form-actions center-actions">
            <button type="submit" className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "SUBMIT"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMemberPage;
