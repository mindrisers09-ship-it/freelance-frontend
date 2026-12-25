
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Star,
  UserRound,
  RefreshCw,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

const API_BASE_URL = "https://freelance.certedtechnologies.com/api";
const API_URL = `${API_BASE_URL}/trainers/all`;

const FreelancePro = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  const getName = (trainer) =>
    trainer?.name ||
    trainer?.fullName ||
    trainer?.trainerName ||
    "Trainer";

  const getSkills = (trainer) => {
    const value =
      trainer?.skills ||
      trainer?.expertise ||
      trainer?.specializations ||
      [];

    if (Array.isArray(value)) {
      return value
        .map((item) =>
          typeof item === "string"
            ? item
            : item?.name || item?.skillName || item?.skill || ""
        )
        .filter(Boolean);
    }

    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) {
          return parsed.map((item) =>
            typeof item === "string"
              ? item
              : item?.name || item?.skillName || item?.skill || ""
          ).filter(Boolean);
        }
      } catch {
        return value.split(",").map((item) => item.trim()).filter(Boolean);
      }
    }

    return [];
  };

  const getExperience = (trainer) =>
    trainer?.experience ??
    trainer?.yearsOfExperience ??
    trainer?.totalExperience ??
    "";

  const getLocation = (trainer) =>
    [
      trainer?.city || trainer?.location?.city,
      trainer?.state || trainer?.location?.state,
    ]
      .filter(Boolean)
      .join(", ");

  const fetchTrainers = async (showRefreshLoader = false) => {
    try {
      if (showRefreshLoader) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Unable to load trainers (${response.status})`);
      }

      const result = await response.json();

      const data = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result?.trainers)
        ? result.trainers
        : Array.isArray(result?.content)
        ? result.content
        : [];

      setTrainers(data);
    } catch (err) {
      console.error("Trainer fetch error:", err);
      setError(err.message || "Unable to load trainer profiles.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const filteredTrainers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return trainers;

    return trainers.filter((trainer) => {
      const searchable = [
        getName(trainer),
        getLocation(trainer),
        getSkills(trainer).join(" "),
        trainer?.qualification,
        trainer?.designation,
        trainer?.profession,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [trainers, search]);

  const formatExperience = (experience) => {
    if (experience === "" || experience === null || experience === undefined) {
      return "Experience not specified";
    }

    return `${experience} ${
      Number(experience) === 1 ? "Year" : "Years"
    } Experience`;
  };

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="fp-page fp-loading-page">
          <div className="fp-loader-box">
            <Loader2 className="fp-spinner fp-spin" size={36} />
            <h3>Loading Trainers...</h3>
            <p>Please wait while we fetch trainer profiles.</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="fp-page">
        <div className="fp-header">
          <div className="fp-title-row">
            <div className="fp-title-icon">
              <BriefcaseBusiness size={24} />
            </div>

            <div>
              <h1>Find Freelancers</h1>
              <p>
                Discover experienced professionals across different skill
                domains.
              </p>
            </div>
          </div>

          <div className="fp-header-actions">
            <button
              className="fp-refresh-btn"
              onClick={() => fetchTrainers(true)}
              disabled={refreshing}
            >
              <RefreshCw
                size={17}
                className={refreshing ? "fp-spin" : ""}
              />
              <span>Refresh</span>
            </button>

            <div className="fp-count-box">
              <strong>{trainers.length}</strong>
              <span>Trainer Profiles</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="fp-error-alert">
            <AlertCircle size={19} />
            <div>
              <strong>Unable to load trainers</strong>
              <p>{error}</p>
            </div>
            <button
              onClick={() => fetchTrainers()}
              className="fp-error-retry"
            >
              Retry
            </button>
          </div>
        )}

        <div className="fp-toolbar">
          <div className="fp-search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search trainers by name, location or skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                className="fp-search-clear"
                onClick={() => setSearch("")}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="fp-result-text">
            Showing <strong>{filteredTrainers.length}</strong> trainer
            {filteredTrainers.length !== 1 ? "s" : ""}
          </div>
        </div>

        {filteredTrainers.length === 0 ? (
          <div className="fp-empty-state">
            <div className="fp-empty-icon">
              <UserRound size={42} />
            </div>

            <h2>
              {search ? "No trainers found" : "No trainer profiles available"}
            </h2>

            <p>
              {search
                ? "Try another name, skill or location."
                : "Trainer profiles will appear here once available."}
            </p>
          </div>
        ) : (
          <div className="fp-grid">
            {filteredTrainers.map((trainer, index) => {
              const name = getName(trainer);
              const skills = getSkills(trainer);
              const experience = getExperience(trainer);
              const location = getLocation(trainer);

              return (
                <div className="fp-card" key={trainer?.id || trainer?._id || index}>
                  <div className="fp-card-top">
                    <div className="fp-avatar">
                      {name.charAt(0).toUpperCase()}
                    </div>

                    <div className="fp-card-heading">
                      <h3>{name}</h3>
                      <span className="fp-status active">
                        Freelancer
                      </span>
                    </div>
                  </div>

                  {skills.length > 0 && (
                    <div className="fp-skills">
                      {skills.slice(0, 5).map((skill, skillIndex) => (
                        <span
                          key={`${skill}-${skillIndex}`}
                          className="fp-skill"
                        >
                          {skill}
                        </span>
                      ))}

                      {skills.length > 5 && (
                        <span className="fp-more-skill">
                          +{skills.length - 5}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="fp-details">
                    <div className="fp-detail">
                      <BriefcaseBusiness size={16} />
                      <span>{formatExperience(experience)}</span>
                    </div>

                    {location && (
                      <div className="fp-detail">
                        <MapPin size={16} />
                        <span>{location}</span>
                      </div>
                    )}

                    {trainer?.qualification && (
                      <div className="fp-detail">
                        <Star size={16} />
                        <span>{trainer.qualification}</span>
                      </div>
                    )}
                  </div>

                  <div className="fp-card-footer">
                    <div className="fp-professional">
                      <div className="fp-professional-icon">
                        <Star size={14} />
                      </div>
                      <span>Professional Trainer</span>
                    </div>

                    <button
                      className="fp-view-btn"
                      onClick={() => setSelectedTrainer(trainer)}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selectedTrainer && (
          <div
            className="fp-modal-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedTrainer(null);
              }
            }}
          >
            <div className="fp-profile-modal">
              <button
                className="fp-profile-close"
                onClick={() => setSelectedTrainer(null)}
              >
                <X size={21} />
              </button>

              <div className="fp-profile-header">
                <div className="fp-profile-avatar">
                  {getName(selectedTrainer).charAt(0).toUpperCase()}
                </div>

                <div>
                  <h2>{getName(selectedTrainer)}</h2>
                  <span className="fp-profile-role">
                    Professional Trainer
                  </span>
                </div>
              </div>

              <div className="fp-profile-info-grid">
                <div className="fp-profile-info">
                  <BriefcaseBusiness size={18} />
                  <div>
                    <span>Experience</span>
                    <strong>
                      {formatExperience(getExperience(selectedTrainer))}
                    </strong>
                  </div>
                </div>

                <div className="fp-profile-info">
                  <MapPin size={18} />
                  <div>
                    <span>Location</span>
                    <strong>{getLocation(selectedTrainer) || "Not specified"}</strong>
                  </div>
                </div>

                {selectedTrainer?.qualification && (
                  <div className="fp-profile-info">
                    <Star size={18} />
                    <div>
                      <span>Qualification</span>
                      <strong>{selectedTrainer.qualification}</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="fp-profile-section">
                <h3>Skills & Expertise</h3>

                <div className="fp-profile-skills">
                  {getSkills(selectedTrainer).length > 0 ? (
                    getSkills(selectedTrainer).map((skill, index) => (
                      <span key={`${skill}-${index}`}>{skill}</span>
                    ))
                  ) : (
                    <p>No skills added.</p>
                  )}
                </div>
              </div>

              {selectedTrainer?.bio && (
                <div className="fp-profile-section">
                  <h3>About</h3>
                  <p className="fp-remark">{selectedTrainer.bio}</p>
                </div>
              )}

              <div className="fp-profile-footer">
                <span>
                  <strong>Trainer Profile</strong>
                </span>

                <button onClick={() => setSelectedTrainer(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

/* Keep your existing styles variable below this line unchanged. */

const styles = `

:root {
  --workdo-navy: #0B2D6B;
  --workdo-blue: #1E63E9;
  --workdo-purple: #7315C7;
  --workdo-orange: #FF8A00;
  --workdo-deep-orange: #FF5A00;
  --workdo-white: #FFFFFF;

  --workdo-bg: #F7F9FD;
  --workdo-border: #E3EAF5;
  --workdo-text: #17345F;
  --workdo-muted: #71809A;
}

* {
  box-sizing: border-box;
}

.fp-page {
  min-height: 100vh;
  padding: 28px;
  margin-top: 90px;
  background: #F3F7FD;
  color: #202124;
}

/* =========================================================
   HEADER
========================================================= */

.fp-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.fp-title-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.fp-title-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0B2D6B;
  color: white;
  box-shadow: 0 8px 20px rgba(62, 15, 141, 0.18);
}

.fp-header h1 {
  margin: 0;
  font-size: 26px;
  font-weight: 800;
  color: #25153f;
}

.fp-header p {
  margin: 5px 0 0;
  color: #747084;
  font-size: 14px;
}

.fp-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fp-refresh-btn,
.fp-add-btn {
  height: 44px;
  border-radius: 11px;
  padding: 0 15px;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.fp-refresh-btn {
  background: white;
  color: #4d455a;
  border: 1px solid #e5e1ed;
}

.fp-refresh-btn:hover {
  border-color: #1E63E9;
  color: #0B2D6B;
}

.fp-refresh-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.fp-add-btn {
  background: #0B2D6B;
  color: white;
  box-shadow: 0 7px 18px rgba(62, 15, 141, 0.2);
}

.fp-add-btn:hover {
  transform: translateY(-1px);
  background: #4b18a2;
}

.fp-count-box {
  min-width: 125px;
  height: 44px;
  padding: 6px 13px;
  border-radius: 11px;
  background: white;
  border: 1px solid #e7e2ef;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.fp-count-box strong {
  color: #0B2D6B;
  font-size: 17px;
  line-height: 17px;
}

.fp-count-box span {
  font-size: 10px;
  color: #817a8d;
  margin-top: 2px;
}

/* =========================================================
   ALERTS
========================================================= */

.fp-success-alert,
.fp-error-alert {
  margin-bottom: 18px;
  border-radius: 12px;
  padding: 13px 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.fp-success-alert {
  background: #effaf2;
  border: 1px solid #bce7c7;
  color: #247438;
}

.fp-error-alert {
  background: #fff3f2;
  border: 1px solid #f1cac6;
  color: #a02f24;
}

.fp-error-alert div {
  flex: 1;
}

.fp-error-alert strong {
  display: block;
}

.fp-error-alert p {
  margin: 3px 0 0;
  font-size: 12px;
}

.fp-error-retry {
  border: none;
  background: white;
  border: 1px solid #e3b6b2;
  border-radius: 8px;
  padding: 7px 12px;
  cursor: pointer;
  font-weight: 700;
  color: #a02f24;
}

/* =========================================================
   TOOLBAR
========================================================= */

.fp-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 22px;
}

.fp-search-box {
  flex: 1;
  max-width: 700px;
  height: 48px;
  background: white;
  border: 1px solid #e3dfea;
  border-radius: 12px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  gap: 10px;
  color: #8a8295;
}

.fp-search-box:focus-within {
  border-color: #1E63E9;
  box-shadow: 0 0 0 3px rgba(149, 100, 221, 0.09);
}

.fp-search-box input {
  border: none;
  outline: none;
  flex: 1;
  background: transparent;
  font-size: 14px;
  color: #2a2530;
}

.fp-search-box input::placeholder {
  color: #aaa3b1;
}

.fp-search-clear {
  width: 28px;
  height: 28px;
  border: none;
  background: #f3f0f7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #696170;
  cursor: pointer;
}

.fp-result-text {
  color: #77707f;
  font-size: 13px;
}

.fp-result-text strong {
  color: #0B2D6B;
}

/* =========================================================
   GRID
========================================================= */

.fp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.fp-card {
  background: white;
  border: 1px solid #e8e3ee;
  border-radius: 16px;
  padding: 19px;
  transition: 0.22s ease;
  box-shadow: 0 4px 15px rgba(33, 18, 48, 0.035);
}

.fp-card:hover {
  transform: translateY(-3px);
  border-color: #d5c7e7;
  box-shadow: 0 14px 30px rgba(62, 15, 141, 0.09);
}

.fp-card-top {
  display: flex;
  align-items: center;
  gap: 13px;
}

.fp-avatar {
  width: 51px;
  height: 51px;
  flex-shrink: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, #0B2D6B, #1E63E9);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 21px;
  font-weight: 800;
}

.fp-card-heading {
  flex: 1;
  min-width: 0;
}

.fp-card-heading h3 {
  margin: 0;
  color: #2b2035;
  font-size: 16px;
  font-weight: 800;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fp-status {
  display: inline-flex;
  margin-top: 6px;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.2px;
}

.fp-status.approved,
.fp-status.active {
  color: #23743e;
  background: #e9f8ed;
}

.fp-status.pending {
  color: #90610b;
  background: #fff5d9;
}

.fp-status.inactive {
  color: #69616f;
  background: #f0edf3;
}

.fp-status.blocked {
  color: #a52f28;
  background: #fff0ef;
}

/* =========================================================
   SKILLS
========================================================= */

.fp-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 17px;
}

.fp-skill,
.fp-more-skill {
  background: #f2ecfb;
  color: #5f31a4;
  border-radius: 7px;
  padding: 5px 8px;
  font-size: 11px;
  font-weight: 700;
}

.fp-more-skill {
  background: #f3f1f5;
  color: #706878;
}

/* =========================================================
   DETAILS
========================================================= */

.fp-details {
  margin-top: 17px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fp-detail {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #6f6877;
  min-width: 0;
  font-size: 12px;
}

.fp-detail svg {
  color: #1E63E9;
  flex-shrink: 0;
}

.fp-detail span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* =========================================================
   FOOTER
========================================================= */

.fp-card-footer {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid #eeeaf1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fp-professional {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.fp-professional span {
  font-size: 11px;
  color: #736b7d;
  white-space: nowrap;
}

.fp-professional-icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: #faf4d4;
  color: #8e7b16;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fp-view-btn {
  border: none;
  background: #0B2D6B;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.fp-view-btn:hover {
  background: #4c1ba0;
}

/* =========================================================
   EMPTY
========================================================= */

.fp-empty-state {
  min-height: 420px;
  background: white;
  border: 1px dashed #d8d0e0;
  border-radius: 17px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  text-align: center;
}

.fp-empty-icon {
  width: 80px;
  height: 80px;
  border-radius: 22px;
  background: #f0eafa;
  color: #6e42b0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fp-empty-state h2 {
  margin: 17px 0 7px;
  color: #30243a;
}

.fp-empty-state p {
  margin: 0 0 20px;
  color: #817989;
  font-size: 13px;
}

.fp-empty-add-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  border: none;
  background: #0B2D6B;
  color: white;
  padding: 10px 15px;
  border-radius: 9px;
  font-weight: 700;
  cursor: pointer;
}

/* =========================================================
   MODAL
========================================================= */

.fp-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(24, 18, 31, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  z-index: 9999;
}

.fp-create-modal {
  width: min(760px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  background: white;
  border-radius: 19px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.22);
}

.fp-modal-header {
  padding: 22px 24px;
  border-bottom: 1px solid #ece8f0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
}

.fp-modal-header h2 {
  margin: 0;
  font-size: 21px;
  color: #2b2036;
}

.fp-modal-header p {
  margin: 5px 0 0;
  color: #827a8a;
  font-size: 12px;
}

.fp-modal-close,
.fp-profile-close {
  width: 35px;
  height: 35px;
  border: none;
  background: #f3f0f5;
  color: #675e6d;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.fp-modal-close:hover,
.fp-profile-close:hover {
  background: #eae4ef;
}

.fp-form-body {
  padding: 24px;
}

.fp-section-title {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 17px;
}

.fp-section-second {
  margin-top: 28px;
}

.fp-section-number {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  flex-shrink: 0;
  background: #eee8f8;
  color: #0B2D6B;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 12px;
}

.fp-section-title h3 {
  margin: 0;
  color: #30243a;
  font-size: 14px;
}

.fp-section-title p {
  margin: 4px 0 0;
  color: #8b8290;
  font-size: 11px;
}

.fp-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.fp-form-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.fp-form-group.fp-full {
  grid-column: 1 / -1;
}

.fp-form-group label {
  font-size: 12px;
  color: #4b4253;
  font-weight: 700;
}

.fp-form-group label span {
  color: #c83b32;
}

.fp-form-group input,
.fp-form-group select,
.fp-form-group textarea {
  height: 43px;
  border: 1px solid #ddd7e4;
  border-radius: 9px;
  outline: none;
  padding: 0 12px;
  font-size: 13px;
  color: #29222f;
  background: white;
  transition: 0.2s ease;
}

.fp-form-group input:focus,
.fp-form-group select:focus,
.fp-form-group textarea:focus {
  border-color: #1E63E9;
  box-shadow: 0 0 0 3px rgba(149, 100, 221, 0.09);
}

.fp-form-group small {
  color: #928995;
  font-size: 10px;
}

.fp-form-error {
  margin-top: 18px;
  padding: 11px 13px;
  border-radius: 9px;
  background: #fff2f0;
  border: 1px solid #f1cbc7;
  color: #a33128;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.fp-modal-footer {
  padding: 16px 24px;
  border-top: 1px solid #ece8f0;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.fp-cancel-btn,
.fp-create-btn {
  height: 42px;
  border-radius: 9px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 700;
  cursor: pointer;
}

.fp-cancel-btn {
  background: white;
  border: 1px solid #ddd6e4;
  color: #655d6d;
}

.fp-create-btn {
  background: #0B2D6B;
  border: 1px solid #0B2D6B;
  color: white;
}

.fp-create-btn:hover {
  background: #4c1ba0;
}

.fp-create-btn:disabled,
.fp-cancel-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* =========================================================
   PROFILE MODAL
========================================================= */

.fp-profile-modal {
  width: min(610px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: white;
  border-radius: 18px;
  padding: 25px;
  position: relative;
}

.fp-profile-close {
  position: absolute;
  top: 18px;
  right: 18px;
}

.fp-profile-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-right: 45px;
}

.fp-profile-avatar {
  width: 64px;
  height: 64px;
  border-radius: 17px;
  background: linear-gradient(135deg, #0B2D6B, #1E63E9);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  font-weight: 800;
}

.fp-profile-header h2 {
  margin: 0;
  font-size: 22px;
  color: #2c2236;
}

.fp-profile-role {
  display: inline-block;
  margin-top: 5px;
  font-size: 12px;
  color: #7d7387;
}

.fp-profile-info-grid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.fp-profile-info {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px;
  border: 1px solid #ece8f0;
  border-radius: 11px;
  background: #fcfbfd;
}

.fp-profile-info svg {
  color: #6f42b2;
  margin-top: 2px;
  flex-shrink: 0;
}

.fp-profile-info span {
  display: block;
  color: #89818e;
  font-size: 10px;
  margin-bottom: 4px;
}

.fp-profile-info strong {
  font-size: 12px;
  color: #34283e;
  word-break: break-word;
}

.fp-profile-section {
  margin-top: 22px;
}

.fp-profile-section h3 {
  margin: 0 0 11px;
  color: #34283e;
  font-size: 14px;
}

.fp-profile-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.fp-profile-skills span {
  padding: 6px 9px;
  border-radius: 7px;
  background: #f0eafa;
  color: #6034a5;
  font-size: 11px;
  font-weight: 700;
}

.fp-profile-skills p {
  margin: 0;
  color: #8e8694;
  font-size: 12px;
}

.fp-remark {
  margin: 0;
  border-radius: 10px;
  padding: 12px;
  background: #faf8fc;
  border: 1px solid #eee9f3;
  color: #685e70;
  font-size: 12px;
  line-height: 1.6;
}

.fp-profile-footer {
  margin-top: 25px;
  padding-top: 16px;
  border-top: 1px solid #ece8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fp-profile-footer span {
  color: #7f7685;
  font-size: 12px;
}

.fp-profile-footer strong {
  color: #0B2D6B;
}

.fp-profile-footer button {
  border: none;
  background: #0B2D6B;
  color: white;
  border-radius: 8px;
  padding: 9px 15px;
  font-weight: 700;
  cursor: pointer;
}

/* =========================================================
   LOADING
========================================================= */

.fp-loading-page {
  display: flex;
  align-items: center;
  justify-content: center;
}

.fp-loader-box {
  background: white;
  border: 1px solid #e7e1ed;
  border-radius: 17px;
  padding: 38px;
  text-align: center;
  box-shadow: 0 15px 40px rgba(45, 28, 58, 0.07);
}

.fp-loader-box h3 {
  margin: 15px 0 5px;
  color: #33263d;
}

.fp-loader-box p {
  margin: 0;
  color: #867d8d;
  font-size: 12px;
}

.fp-spinner {
  color: #0B2D6B;
}

/* =========================================================
   ANIMATION
========================================================= */

.fp-spin {
  animation: fp-spin 0.9s linear infinite;
}

@keyframes fp-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

/* =========================================================
   RESPONSIVE
========================================================= */

@media (max-width: 1200px) {
  .fp-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .fp-header {
    flex-direction: column;
    align-items: stretch;
  }

  .fp-header-actions {
    justify-content: flex-end;
  }

  .fp-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 650px) {
  .fp-page {
    padding: 16px;
  }

  .fp-header-actions {
    flex-wrap: wrap;
  }

  .fp-count-box {
    flex: 1;
  }

  .fp-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .fp-search-box {
    max-width: none;
  }

  .fp-form-grid {
    grid-template-columns: 1fr;
  }

  .fp-form-group.fp-full {
    grid-column: auto;
  }

  .fp-profile-info-grid {
    grid-template-columns: 1fr;
  }

  .fp-modal-overlay {
    padding: 10px;
  }

  .fp-create-modal,
  .fp-profile-modal {
    border-radius: 14px;
  }

  .fp-modal-header,
  .fp-form-body,
  .fp-modal-footer {
    padding-left: 17px;
    padding-right: 17px;
  }

  .fp-modal-footer {
    flex-direction: column;
  }

  .fp-cancel-btn,
  .fp-create-btn {
    width: 100%;
    justify-content: center;
  }
}

/* =========================================================
   WORKDO THEME OVERRIDES
   Layout and functionality remain unchanged
========================================================= */

/* =========================================================
   WORKDO THEME OVERRIDES
   Blue + Purple Gradient Theme
   Layout and functionality remain unchanged
========================================================= */

.fp-page {
  background: var(--workdo-bg);
  color: var(--workdo-text);
}

.fp-header h1 {
  color: var(--workdo-navy);
}

.fp-header p {
  color: var(--workdo-muted);
}

/* Header icon */
.fp-title-icon {
  background: linear-gradient(
    135deg,
    var(--workdo-blue) 0%,
    var(--workdo-purple) 100%
  );
  color: var(--workdo-white);
  box-shadow: 0 8px 20px rgba(115, 21, 199, 0.20);
}

/* Main gradient buttons */
.fp-add-btn,
.fp-create-btn,
.fp-empty-add-btn,
.fp-view-btn {
  background: linear-gradient(
    110deg,
    var(--workdo-blue) 0%,
    var(--workdo-purple) 100%
  );
  border-color: transparent;
  color: var(--workdo-white);
  transition: all 0.25s ease;
}

.fp-add-btn:hover,
.fp-create-btn:hover,
.fp-empty-add-btn:hover,
.fp-view-btn:hover {
  background: linear-gradient(
    110deg,
    var(--workdo-navy) 0%,
    var(--workdo-purple) 100%
  );
}

/* Refresh button */
.fp-refresh-btn:hover {
  border-color: var(--workdo-purple);
  color: var(--workdo-purple);
}

/* Count and search */
.fp-count-box {
  border-color: var(--workdo-border);
}

.fp-count-box strong,
.fp-result-text strong {
  color: var(--workdo-blue);
}

.fp-search-box {
  border-color: var(--workdo-border);
}

.fp-search-box:focus-within {
  border-color: var(--workdo-purple);
  box-shadow: 0 0 0 3px rgba(115, 21, 199, 0.09);
}

/* Freelancer cards */
.fp-card {
  border-color: var(--workdo-border);
}

.fp-card:hover {
  border-color: var(--workdo-purple);
  box-shadow: 0 14px 30px rgba(115, 21, 199, 0.10);
}

/* Blue-purple gradient avatars */
.fp-avatar,
.fp-profile-avatar {
  background: linear-gradient(
    135deg,
    var(--workdo-blue) 0%,
    var(--workdo-purple) 100%
  );
  color: var(--workdo-white);
  box-shadow: 0 7px 16px rgba(115, 21, 199, 0.16);
}

/* Skills */
.fp-skill,
.fp-more-skill {
  background: #EEF3FF;
  color: var(--workdo-blue);
}

/* Details icons */
.fp-detail svg {
  color: var(--workdo-purple);
}

/* Professional icon */
.fp-professional-icon {
  background: #FFF1DF;
  color: var(--workdo-orange);
}

/* Card footer */
.fp-card-footer {
  border-top-color: var(--workdo-border);
}

/* Empty state */
.fp-empty-icon {
  background: linear-gradient(
    135deg,
    #EEF3FF,
    #F3EAFE
  );
  color: var(--workdo-purple);
}

/* Modal sections */
.fp-section-number {
  background: #F3EAFE;
  color: var(--workdo-purple);
}

/* Form focus */
.fp-form-group input:focus,
.fp-form-group select:focus,
.fp-form-group textarea:focus {
  border-color: var(--workdo-purple);
  box-shadow: 0 0 0 3px rgba(115, 21, 199, 0.09);
}

/* Profile modal */
.fp-profile-info svg {
  color: var(--workdo-purple);
}

.fp-profile-skills span {
  background: #EEF3FF;
  color: var(--workdo-blue);
}

.fp-profile-footer strong {
  color: var(--workdo-purple);
}

.fp-profile-footer button {
  background: linear-gradient(
    110deg,
    var(--workdo-blue),
    var(--workdo-purple)
  );
  color: var(--workdo-white);
}

.fp-profile-footer button:hover {
  background: linear-gradient(
    110deg,
    var(--workdo-navy),
    var(--workdo-purple)
  );
}

/* Loading */
.fp-spinner {
  color: var(--workdo-purple);
}
`;

export default FreelancePro;
