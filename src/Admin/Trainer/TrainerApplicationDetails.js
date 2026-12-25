
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  User,
  Mail,
  CheckCircle2,
XCircle,
  Phone,
  MapPin,
  CalendarDays,
  Clock,
  FileText,
  Video,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import "./TrainerApplicationDetails.css";

const API_URL = "https://freelance.certedtechnologies.com/api/job-applications";

const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const showValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }

  return value;
};

export default function TrainerApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [responseLoading, setResponseLoading] = useState(false);
const [responseError, setResponseError] = useState("");
const [responseMessage, setResponseMessage] = useState("");

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await axios.get(`${API_URL}/${id}`, {
          headers: {
            Accept: "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });

        setApplication(response.data);
      } catch (err) {
        console.error("Application details error:", err);

        if (err.response?.status === 404) {
          setError("Application not found.");
        } else if (err.response?.status === 401 || err.response?.status === 403) {
          setError("You are not authorized to view this application. Please login again.");
        } else {
          setError(
            err.response?.data?.message ||
            "Unable to load application details. Please try again."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchApplication();
    } else {
      setError("Invalid application ID.");
      setLoading(false);
    }
  }, [id]);

  const handleInterviewResponse = async (response) => {
  if (response === "REJECTED") {
    const confirmed = window.confirm(
      "Are you sure you want to reject this interview invitation?"
    );

    if (!confirmed) return;
  }

  try {
    setResponseLoading(true);
    setResponseError("");
    setResponseMessage("");

    const token = localStorage.getItem("token");

    const result = await axios.patch(
      `${API_URL}/${application.applicationId}/interview-response`,
      null,
      {
        params: {
          trainerId: application.trainerId,
          response,
        },
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      }
    );

    const updatedApplication = result.data?.data ?? result.data;

    setApplication((previous) => ({
      ...previous,
      ...updatedApplication,
    }));

    setResponseMessage(
      response === "ACCEPTED"
        ? "Interview invitation accepted successfully."
        : "Interview invitation rejected successfully."
    );
  } catch (err) {
    console.error("Interview response error:", err);

    setResponseError(
      err.response?.data?.message ||
      err.response?.data?.error ||
      "Unable to submit your response. Please try again."
    );
  } finally {
    setResponseLoading(false);
  }
};

  if (loading) {
    return (
      <main className="application-details-page">
        <div className="application-details-state">
          <LoaderCircle className="application-details-spinner" size={34} />
          <p>Loading application details...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="application-details-page">
        <button
          className="application-back-button"
          onClick={() => navigate("/trainer/my-applications")}
        >
          <ArrowLeft size={18} />
          Back to Applications
        </button>

        <div className="application-details-error">
          <AlertCircle size={35} />
          <h2>Unable to display application</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </main>
    );
  }

  const status = String(application.applicationStatus || "PENDING")
    .replaceAll("_", " ");

  return (
    <main className="application-details-page">
      <button
        className="application-back-button"
        onClick={() => navigate("/trainer/my-applications")}
      >
        <ArrowLeft size={18} />
        Back to Applications
      </button>

      <header className="application-details-header">
        <div>
          <span className="application-details-eyebrow">
            TRAINER DASHBOARD
          </span>
          <h1>Application Details</h1>
          <p>View your job application information and current status.</p>
        </div>

        <span
          className={`application-status-badge ${String(
            application.applicationStatus || "PENDING"
          ).toLowerCase()}`}
        >
          {status}
        </span>
      </header>

      <section className="application-details-card">
        <div className="application-card-heading">
          <div className="application-section-icon">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <h2>{showValue(application.jobTitle)}</h2>
            <p>{showValue(application.companyName)}</p>
          </div>
        </div>

        <div className="application-info-grid">
          <div className="application-info-item">
            <span>Application Number</span>
            <strong>{showValue(application.applicationNumber)}</strong>
          </div>

          <div className="application-info-item">
            <span>Application ID</span>
            <strong>{application.applicationId}</strong>
          </div>

          <div className="application-info-item">
            <span>Job Location</span>
            <strong>
              <MapPin size={15} />
              {showValue(application.jobLocation)}
            </strong>
          </div>

          <div className="application-info-item">
            <span>Applied On</span>
            <strong>
              <CalendarDays size={15} />
              {formatDate(application.appliedAt)}
            </strong>
          </div>

          <div className="application-info-item">
            <span>Last Updated</span>
            <strong>{formatDate(application.updatedAt)}</strong>
          </div>

          <div className="application-info-item">
            <span>Application Status</span>
            <strong>{status}</strong>
          </div>
        </div>
      </section>

      <section className="application-details-card">
        <div className="application-section-heading">
          <Building2 size={21} />
          <h2>Company Information</h2>
        </div>

        <div className="application-info-grid">
          <div className="application-info-item">
            <span>Company Name</span>
            <strong>{showValue(application.companyName)}</strong>
          </div>

          <div className="application-info-item">
            <span>Partner ID</span>
            <strong>{showValue(application.partnerId)}</strong>
          </div>
        </div>
      </section>

      <section className="application-details-card">
        <div className="application-section-heading">
          <User size={21} />
          <h2>Trainer Information</h2>
        </div>

        <div className="application-info-grid">
          <div className="application-info-item">
            <span>Trainer Name</span>
            <strong>{showValue(application.trainerName)}</strong>
          </div>

          <div className="application-info-item">
            <span>Trainer ID</span>
            <strong>{showValue(application.trainerId)}</strong>
          </div>

          <div className="application-info-item">
            <span>Email</span>
            <strong>
              <Mail size={15} />
              {showValue(application.trainerEmail)}
            </strong>
          </div>

          <div className="application-info-item">
            <span>Phone</span>
            <strong>
              <Phone size={15} />
              {showValue(application.trainerPhone)}
            </strong>
          </div>
        </div>
      </section>

      <section className="application-details-card">
        <div className="application-section-heading">
          <FileText size={21} />
          <h2>Application Documents</h2>
        </div>

        <div className="application-document">
          <div>
            <FileText size={20} />
            <div>
              <strong>Resume</strong>
              <p>{showValue(application.resumeName)}</p>
            </div>
          </div>
        </div>

        <div className="application-cover-letter">
          <h3>Cover Letter</h3>
          <p>{showValue(application.coverLetter)}</p>
        </div>
      </section>

      <section className="application-details-card">
        <div className="application-section-heading">
          <CalendarDays size={21} />
          <h2>Interview Details</h2>
        </div>

        <div className="application-info-grid">
          <div className="application-info-item">
            <span>Interview Date</span>
            <strong>{showValue(application.interviewDate)}</strong>
          </div>

          <div className="application-info-item">
            <span>Interview Time</span>
            <strong>
              <Clock size={15} />
              {showValue(application.interviewTime)}
            </strong>
          </div>

          <div className="application-info-item">
            <span>Interview Mode</span>
            <strong>
              <Video size={15} />
              {showValue(application.interviewMode)}
            </strong>
          </div>

          <div className="application-info-item">
            <span>Interview Status</span>
            <strong>{showValue(application.interviewStatus)}</strong>
          </div>

          <div className="application-info-item">
            <span>Interview Location</span>
            <strong>{showValue(application.interviewLocation)}</strong>
          </div>

          <div className="application-info-item">
            <span>Meeting Link</span>
            {application.meetingLink ? (
              <a
                href={application.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Meeting
              </a>
            ) : (
              <strong>Not provided</strong>
            )}
          </div>
        </div>

        <div className="application-cover-letter">
          <h3>Interview Remarks</h3>
          <p>{showValue(application.interviewRemarks)}</p>
        </div>
        
      </section>

      {application.remarks && (
        <section className="application-details-card">
          <div className="application-section-heading">
            <FileText size={21} />
            <h2>Application Remarks</h2>
          </div>
          <p className="application-remarks">
            {application.remarks}
          </p>
        </section>
      )}
    </main>
  );
}
