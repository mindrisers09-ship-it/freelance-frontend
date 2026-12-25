
import React, { useEffect, useState } from "react";
import PartnerHeader from "../../component/PartnerHeader";
import PartnerFooter from "../../component/PartnerFooter";

function TrainerRequests() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecentViews = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://freelance.certedtechnologies.com/api/trainers/recent-views",
          {
            headers: {
              ...(token
                ? { Authorization: `Bearer ${token}` }
                : {}),
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 401 || response.status === 403
              ? "Please login again to view your recent trainers."
              : "Unable to load recently viewed trainers."
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from the server.");
        }

        setTrainers(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecentViews();
  }, []);

  const formatDate = (dateValue) => {
    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <PartnerHeader />

      <main className="recent-page">
        <div className="recent-container">
          <div className="recent-heading">
            <div>
              <h1>Recently Viewed Trainers</h1>
              <p>
                View the trainers whose profiles you have visited.
              </p>
            </div>

            <div className="recent-count">
              {trainers.length}{" "}
              {trainers.length === 1 ? "Trainer" : "Trainers"}
            </div>
          </div>

          <section className="recent-card">
            {loading ? (
              <div className="recent-message">
                Loading recently viewed trainers...
              </div>
            ) : error ? (
              <div className="recent-message recent-error">
                {error}
              </div>
            ) : trainers.length === 0 ? (
              <div className="recent-empty">
                <h3>No recently viewed trainers</h3>
                <p>
                  Trainers you view will appear here.
                </p>
              </div>
            ) : (
              <div className="recent-table-wrapper">
                <table className="recent-table">
                  <thead>
                    <tr>
                      <th>Trainer Name</th>
                      <th>Skills</th>
                      <th>Location</th>
                      <th>Viewed Date &amp; Time</th>
                    </tr>
                  </thead>

                  <tbody>
                    {trainers.map((trainer) => (
                      <tr key={trainer.trainerId}>
                        <td className="recent-name">
                          {trainer.trainerName || "Unnamed Trainer"}
                        </td>

                        <td>
                          {trainer.skills || "Not specified"}
                        </td>

                        <td>
                          {trainer.location ||
                            [trainer.city, trainer.state]
                              .filter(Boolean)
                              .join(", ") ||
                            "Not specified"}
                        </td>

                        <td className="recent-date">
                          {formatDate(trainer.viewedAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>

      <style>{`
        .recent-page {
          min-height: 75vh;
          padding: 32px 24px;
          background: #f8fafc;
        }

        .recent-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .recent-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 24px;
        }

        .recent-heading h1 {
          margin: 0 0 8px;
          color: #1e293b;
          font-size: 28px;
        }

        .recent-heading p {
          margin: 0;
          color: #64748b;
        }

        .recent-count {
          padding: 9px 14px;
          border-radius: 8px;
          background: #ede9fe;
          color: #5b21b6;
          font-weight: 600;
        }

        .recent-card {
          overflow: hidden;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
        }

        .recent-table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .recent-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .recent-table th,
        .recent-table td {
          padding: 16px;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: top;
          text-align: left;
        }

        .recent-table th {
          background: #f8fafc;
          color: #475569;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }

        .recent-table td {
          color: #475569;
          font-size: 14px;
        }

        .recent-table tbody tr:last-child td {
          border-bottom: none;
        }

        .recent-name {
          color: #1e293b !important;
          font-weight: 600;
        }

        .recent-date {
          min-width: 170px;
          white-space: nowrap;
        }

        .recent-message,
        .recent-empty {
          padding: 44px 20px;
          text-align: center;
          color: #64748b;
        }

        .recent-error {
          color: #b91c1c;
        }

        .recent-empty h3 {
          margin: 0 0 8px;
          color: #334155;
        }

        .recent-empty p {
          margin: 0;
        }

        @media (max-width: 640px) {
          .recent-page {
            padding: 24px 12px;
          }

          .recent-heading h1 {
            font-size: 23px;
          }

          .recent-table th,
          .recent-table td {
            padding: 12px;
          }
        }
      `}</style>

      <PartnerFooter />
    </>
  );
}

export default TrainerRequests;
