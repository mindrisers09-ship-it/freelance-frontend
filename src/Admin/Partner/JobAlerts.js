
import React, { useEffect, useState } from "react";
import PartnerHeader from "../../component/PartnerHeader";
import PartnerFooter from "../../component/PartnerFooter";

// Change this URL if your backend uses another port.
const API_BASE_URL = "https://freelance.certedtechnologies.com/api/partner/job-alerts";

function JobAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedAlert, setSelectedAlert] = useState(null);

  const emptyForm = {
    alertName: "",
    keywords: "",
    location: "",
    employeeType: "",
    experienceRequired: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Get the logged-in user's JWT token.
  const getToken = () => {
    return (
      localStorage.getItem("token") ||
      localStorage.getItem("jwtToken")
    );
  };

  // Common API request function.
  const apiRequest = async (url, options = {}) => {
    const token = getToken();

    if (!token) {
      throw new Error("Login session not found. Please login again.");
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    const responseText = await response.text();

    let data = null;

    try {
      data = responseText ? JSON.parse(responseText) : null;
    } catch {
      data = responseText;
    }

    if (!response.ok) {
      throw new Error(
        typeof data === "string"
          ? data
          : data?.message || data?.error || `Request failed (${response.status})`
      );
    }

    return data;
  };

  // Load alerts belonging to the logged-in partner.
  const loadAlerts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest(API_BASE_URL);

      setAlerts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load job alerts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open create form.
  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
    setMessage("");
  };

  // Open edit form.
  const openEditForm = (alert) => {
    setEditingId(alert.id);

    setForm({
      alertName: alert.alertName || "",
      keywords: alert.keywords || "",
      location: alert.location || "",
      employeeType: alert.employeeType || "",
      experienceRequired: alert.experienceRequired || "",
    });

    setShowForm(true);
    setError("");
    setMessage("");
  };

  // Create or update alert.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.alertName.trim()) {
      setError("Please enter an alert name.");
      return;
    }

    if (
      !form.keywords.trim() &&
      !form.location.trim() &&
      !form.employeeType.trim() &&
      !form.experienceRequired.trim()
    ) {
      setError("Please enter at least one job preference.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const url = editingId
        ? `${API_BASE_URL}/${editingId}`
        : API_BASE_URL;

      await apiRequest(url, {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(form),
      });

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);

      setMessage(
        editingId
          ? "Job alert updated successfully."
          : "Job alert created successfully."
      );

      await loadAlerts();
    } catch (err) {
      setError(err.message || "Unable to save job alert.");
    } finally {
      setSaving(false);
    }
  };

  // Activate or deactivate alert.
  const toggleAlert = async (alert) => {
    try {
      setError("");
      setMessage("");

      const newStatus = !alert.active;

      await apiRequest(
        `${API_BASE_URL}/${alert.id}/toggle?active=${newStatus}`,
        { method: "PATCH" }
      );

      setMessage(
        newStatus
          ? "Job alert activated."
          : "Job alert deactivated."
      );

      await loadAlerts();
    } catch (err) {
      setError(err.message || "Unable to update alert status.");
    }
  };

  // Delete alert.
  const deleteAlert = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job alert?")) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await apiRequest(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      });

      setMessage("Job alert deleted successfully.");
      setSelectedAlert(null);

      await loadAlerts();
    } catch (err) {
      setError(err.message || "Unable to delete job alert.");
    }
  };

  // Load matching jobs for an alert.
  const viewMatches = async (alert) => {
    try {
      setError("");
      setMessage("");

      const jobs = await apiRequest(
        `${API_BASE_URL}/${alert.id}/matches`
      );

      setSelectedAlert({
        ...alert,
        matchingJobs: Array.isArray(jobs) ? jobs : [],
      });
    } catch (err) {
      setError(err.message || "Unable to load matching jobs.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      <PartnerHeader />

      <div className="job-alert-page">
        <div className="job-alert-container">

          <div className="job-alert-header">
            <div>
              <h1>Job Alerts</h1>
              <p>
                Create your preferences and discover matching job
                opportunities.
              </p>
            </div>

            <button className="create-alert-btn" onClick={openCreateForm}>
              + Create Alert
            </button>
          </div>

          {error && <div className="alert-message error">{error}</div>}
          {message && <div className="alert-message success">{message}</div>}

          {/* CREATE / EDIT FORM */}
          {showForm && (
            <div className="alert-form-card">
              <div className="form-heading">
                <h2>{editingId ? "Edit Job Alert" : "Create Job Alert"}</h2>

                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="alert-form-grid">

                  <div className="form-group">
                    <label>Alert Name *</label>
                    <input
                      name="alertName"
                      value={form.alertName}
                      onChange={handleInputChange}
                      placeholder="Example: Java Trainer Jobs"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Keywords / Skills</label>
                    <input
                      name="keywords"
                      value={form.keywords}
                      onChange={handleInputChange}
                      placeholder="Java, Spring Boot, DSA"
                    />
                    <small>Separate multiple keywords with commas.</small>
                  </div>

                  <div className="form-group">
                    <label>Preferred Location</label>
                    <input
                      name="location"
                      value={form.location}
                      onChange={handleInputChange}
                      placeholder="Noida, Delhi, Gwalior"
                    />
                  </div>

                  <div className="form-group">
                    <label>Employment Type</label>
                    <select
                      name="employeeType"
                      value={form.employeeType}
                      onChange={handleInputChange}
                    >
                      <option value="">Any employment type</option>
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Experience Required</label>
                    <input
                      name="experienceRequired"
                      value={form.experienceRequired}
                      onChange={handleInputChange}
                      placeholder="Fresher, 0-2 years, 3+ years"
                    />
                  </div>

                </div>

                <div className="form-buttons">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-btn"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Update Alert"
                        : "Save Alert"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ALERT LIST */}
          <div className="alert-list-heading">
            <h2>Your Saved Alerts</h2>
            <span>{alerts.length} alerts</span>
          </div>

          {loading ? (
            <div className="empty-alert-state">Loading your job alerts...</div>
          ) : alerts.length === 0 ? (
            <div className="empty-alert-state">
              <div className="empty-icon">🔔</div>
              <h3>No Job Alerts Yet</h3>
              <p>
                Create your first alert to find jobs matching your
                requirements.
              </p>
              <button className="create-alert-btn" onClick={openCreateForm}>
                Create Your First Alert
              </button>
            </div>
          ) : (
            <div className="alert-list">
              {alerts.map((alert) => (
                <div className="alert-card" key={alert.id}>

                  <div className="alert-icon">🔔</div>

                  <div className="alert-content">
                    <h3>{alert.alertName}</h3>

                    <p>
                      <strong>Keywords:</strong>{" "}
                      {alert.keywords || "Any"}
                    </p>

                    <p>
                      <strong>Location:</strong>{" "}
                      {alert.location || "Any location"}
                    </p>

                    <p>
                      <strong>Employment:</strong>{" "}
                      {alert.employeeType || "Any"}
                      {" · "}
                      <strong>Experience:</strong>{" "}
                      {alert.experienceRequired || "Any"}
                    </p>

                    <small>
                      Created: {formatDate(alert.createdAt)}
                    </small>
                  </div>

                  <div className="alert-actions">

                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={Boolean(alert.active)}
                        onChange={() => toggleAlert(alert)}
                      />
                      <span className="slider"></span>
                    </label>

                    <small className={alert.active ? "active-text" : "inactive-text"}>
                      {alert.active ? "Active" : "Inactive"}
                    </small>

                    <div className="action-buttons">
                      <button
                        onClick={() => viewMatches(alert)}
                        className="match-btn"
                        disabled={!alert.active}
                      >
                        Matches
                      </button>

                      <button
                        onClick={() => openEditForm(alert)}
                        className="edit-btn"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteAlert(alert.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* MATCHING JOBS */}
          {selectedAlert && (
            <div className="matches-section">
              <div className="matches-heading">
                <div>
                  <h2>Matching Jobs</h2>
                  <p>Results for: {selectedAlert.alertName}</p>
                </div>

                <button
                  className="close-matches-btn"
                  onClick={() => setSelectedAlert(null)}
                >
                  Close
                </button>
              </div>

              {!selectedAlert.matchingJobs?.length ? (
                <div className="no-matches">
                  No approved jobs currently match this alert.
                </div>
              ) : (
                selectedAlert.matchingJobs.map((job, index) => (
                  <div className="matching-job-card" key={job.jobId || index}>
                    <h3>{job.jobTitle || "Job Opportunity"}</h3>

                    <p>
                      {job.companyName || "Company"}
                      {" · "}
                      {job.location || "Location not specified"}
                    </p>

                    <p>
                      {job.employeeType || "Employment type not specified"}
                      {" · "}
                      {job.experienceRequired || "Experience not specified"}
                    </p>

                    {job.skillsRequired && (
                      <small>Skills: {job.skillsRequired}</small>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

        </div>
      </div>

      <style>{`
        .job-alert-page {
          min-height: 100vh;
          background: #f5f3f8;
          padding: 35px 20px;
        }

        .job-alert-container {
          max-width: 1100px;
          margin: auto;
        }

        .job-alert-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
        }

        .job-alert-header h1 {
          margin: 0;
          color: #2B0C61;
          font-size: 28px;
        }

        .job-alert-header p {
          color: #716984;
          margin: 8px 0 0;
        }

        .create-alert-btn, .save-btn {
          background: #0B2D6B;
          color: white;
          border: none;
          border-radius: 7px;
          padding: 12px 20px;
          cursor: pointer;
          font-weight: 600;
        }

        .create-alert-btn:hover, .save-btn:hover {
          background: #26065C;
        }

        .alert-message {
          padding: 13px 16px;
          border-radius: 8px;
          margin-bottom: 18px;
        }

        .error {
          background: #fee2e2;
          color: #991b1b;
        }

        .success {
          background: #dcfce7;
          color: #166534;
        }

        .alert-form-card, .alert-card, .matches-section {
          background: white;
          border-radius: 12px;
          padding: 22px;
          box-shadow: 0 4px 15px rgba(0,0,0,.05);
          margin-bottom: 20px;
        }

        .form-heading, .matches-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .form-heading h2, .matches-heading h2 {
          color: #2B0C61;
          margin: 0;
          font-size: 20px;
        }

        .close-btn {
          background: none;
          border: none;
          font-size: 26px;
          cursor: pointer;
          color: #716984;
        }

        .alert-form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .form-group label {
          font-weight: 600;
          color: #2B0C61;
        }

        .form-group input, .form-group select {
          padding: 12px;
          border: 1px solid #ddd5e8;
          border-radius: 7px;
          outline: none;
          font-size: 14px;
          background: white;
        }

        .form-group input:focus, .form-group select:focus {
          border-color: #1E63E9;
        }

        .form-group small {
          color: #716984;
        }

        .form-buttons {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 22px;
        }

        .cancel-btn, .close-matches-btn {
          background: #eee9f5;
          color: #0B2D6B;
          border: none;
          padding: 11px 18px;
          border-radius: 7px;
          cursor: pointer;
        }

        .save-btn:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .alert-list-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 28px 0 16px;
        }

        .alert-list-heading h2 {
          font-size: 20px;
          color: #2B0C61;
          margin: 0;
        }

        .alert-list-heading span {
          color: #716984;
          font-size: 14px;
        }

        .alert-card {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .alert-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #eee6fa;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 21px;
        }

        .alert-content {
          flex: 1;
          min-width: 0;
        }

        .alert-content h3 {
          margin: 0 0 9px;
          color: #2B0C61;
        }

        .alert-content p {
          margin: 5px 0;
          color: #625A6B;
          font-size: 14px;
        }

        .alert-content small {
          color: #8B8492;
          display: block;
          margin-top: 9px;
        }

        .alert-actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          inset: 0;
          background: #cbd5e1;
          border-radius: 20px;
          cursor: pointer;
          transition: .2s;
        }

        .slider:before {
          content: "";
          position: absolute;
          width: 18px;
          height: 18px;
          left: 3px;
          top: 3px;
          background: white;
          border-radius: 50%;
          transition: .2s;
        }

        .switch input:checked + .slider {
          background: #0B2D6B;
        }

        .switch input:checked + .slider:before {
          transform: translateX(20px);
        }

        .active-text {
          color: #15803d;
          font-size: 12px;
        }

        .inactive-text {
          color: #8B8492;
          font-size: 12px;
        }

        .action-buttons {
          display: flex;
          gap: 6px;
          margin-top: 5px;
        }

        .action-buttons button {
          border: none;
          padding: 7px 10px;
          border-radius: 5px;
          cursor: pointer;
          font-size: 12px;
        }

        .match-btn {
          background: #eee6fa;
          color: #0B2D6B;
        }

        .edit-btn {
          background: #e0f2fe;
          color: #0369a1;
        }

        .delete-btn {
          background: #fee2e2;
          color: #b91c1c;
        }

        .action-buttons button:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .empty-alert-state, .no-matches {
          text-align: center;
          padding: 45px 20px;
          background: white;
          border-radius: 12px;
          color: #716984;
        }

        .empty-alert-state h3 {
          color: #2B0C61;
        }

        .empty-icon {
          font-size: 35px;
        }

        .empty-alert-state .create-alert-btn {
          margin-top: 12px;
        }

        .matches-heading p {
          color: #716984;
          margin: 7px 0 0;
        }

        .matching-job-card {
          border: 1px solid #e7def3;
          padding: 16px;
          border-radius: 9px;
          margin-top: 12px;
        }

        .matching-job-card h3 {
          color: #0B2D6B;
          margin: 0 0 8px;
        }

        .matching-job-card p {
          color: #625A6B;
          margin: 6px 0;
        }

        .matching-job-card small {
          color: #716984;
        }

        @media(max-width: 700px) {
          .job-alert-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .alert-form-grid {
            grid-template-columns: 1fr;
          }

          .alert-card {
            flex-wrap: wrap;
            align-items: flex-start;
          }

          .alert-content {
            width: calc(100% - 70px);
            flex: none;
          }

          .alert-actions {
            width: 100%;
            flex-direction: row;
            justify-content: flex-end;
            flex-wrap: wrap;
          }

          .action-buttons {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <PartnerFooter />
    </>
  );
}

export default JobAlerts;
