
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  RefreshCw,
  Eye,
  ArrowLeft,
  CalendarDays,
  Inbox,
  BriefcaseBusiness,
  AlertCircle,
  MapPin,
  IndianRupee,
  Send,
  X,
} from "lucide-react";

const API_BASE = "https://freelance.certedtechnologies.com/api";

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
};

const getStoredUserId = () => {
  const user = getStoredUser();

  return (
    user?.userId ??
    user?.user_id ??
    user?.user?.userId ??
    user?.user?.user_id ??
    user?.user?.id ??
    user?.id ??
    null
  );
};

const getNotificationId = (item) =>
  item?.id ?? item?.notificationId ?? item?.notification_id;

const getNotificationType = (item) =>
  String(
    item?.notificationType ??
      item?.notification_type ??
      item?.type ??
      ""
  ).toUpperCase();

const getReferenceType = (item) =>
  String(
    item?.referenceType ?? item?.reference_type ?? ""
  ).toUpperCase();

const getReferenceId = (item) =>
  item?.referenceId ??
  item?.reference_id ??
  item?.referenceID ??
  null;

  const getInterviewResponse = (item) =>
  String(
    item?.interviewResponse ??
    item?.interview_response ??
    ""
  ).toUpperCase();

const getTitle = (item) => item?.title || "Notification";

const getMessage = (item) =>
  item?.message ||
  item?.description ||
  "You have a new notification.";

const getCreatedAt = (item) => {
  const value =
    item?.createdAt ??
    item?.created_at ??
    item?.date ??
    item?.timestamp;

  if (!value) return "Date unavailable";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      });
};

const isInvitation = (item) => {
  const type = getNotificationType(item);
  const reference = getReferenceType(item);

  return (
    type === "JOB_INVITE" ||
    type === "TRAINER_INVITE" ||
    reference === "TRAINER_INVITE" ||
    reference === "JOB_INVITATION"
  );
};

const isInterviewInvitation = (item) => {
  const type = getNotificationType(item);
  const reference = getReferenceType(item);
  const title = getTitle(item).toLowerCase();

  const isInterview =
    type === "INTERVIEW_CREATED" ||
    type === "INTERVIEW_UPDATED" ||
    title.includes("interview");

  return (
    isInterview &&
    reference === "JOB_APPLICATION" &&
    Boolean(getReferenceId(item))
  );
};

const getField = (object, ...keys) => {
  for (const key of keys) {
    const value = object?.[key];

    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return null;
};

const getJobTitle = (job) =>
  getField(job, "jobTitle", "title", "job_title") ||
  "Training opportunity";

const getJobLocation = (job) =>
  getField(
    job,
    "location",
    "jobLocation",
    "city",
    "job_location"
  ) || "Not specified";

const getJobDescription = (job) =>
  getField(
    job,
    "jobDescription",
    "description",
    "job_description"
  ) || "No description provided.";

const getJobSalary = (job) =>
  getField(
    job,
    "salary",
    "salaryRange",
    "stipend",
    "compensation",
    "salary_range"
  );

const getJobType = (job) =>
  getField(
    job,
    "jobType",
    "employmentType",
    "job_type",
    "employment_type"
  );

const getJobSkills = (job) =>
  getField(
    job,
    "requiredSkills",
    "skills",
    "subjects",
    "required_skills"
  );

const formatValue = (value) => {
  if (Array.isArray(value)) return value.join(", ");

  if (typeof value === "object" && value !== null) {
    return JSON.stringify(value);
  }

  return String(value);
};

const readResponse = async (response) => {
  const text = await response.text();

  if (!text) return {};

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
};

const getResponseMessage = (data, fallback) =>
  data?.message ||
  data?.error ||
  data?.detail ||
  fallback;

// -----------------------------------------------------
// COMPONENT
// -----------------------------------------------------

export default function TrainerNotifications() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [respondingToInterview, setRespondingToInterview] = useState(null);
const [interviewResponseMessage, setInterviewResponseMessage] = useState("");

  const [selectedInvitation, setSelectedInvitation] = useState(null);
  const [invitationDetails, setInvitationDetails] = useState(null);
  const [jobDetails, setJobDetails] = useState(null);

  const [invitationLoading, setInvitationLoading] = useState(false);
  const [invitationError, setInvitationError] = useState("");

  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");

  // ---------------------------------------------------
  // LOAD NOTIFICATIONS
  // ---------------------------------------------------

  const loadNotifications = useCallback(async (refresh = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const userId = getStoredUserId();

      if (!userId) {
        throw new Error(
          "Trainer login details were not found. Please login again."
        );
      }

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE}/notifications/user/${encodeURIComponent(userId)}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            ...(token
              ? { Authorization: `Bearer ${token}` }
              : {}),
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          getResponseMessage(
            data,
            `Unable to load notifications (${response.status}).`
          )
        );
      }

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.notifications)
            ? data.notifications
            : Array.isArray(data?.content)
              ? data.content
              : [];

      setNotifications(list);
    } catch (err) {
      console.error("Trainer notifications error:", err);
      setError(err?.message || "Unable to load notifications.");
      setNotifications([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);


// ---------------------------------------------------
// MARK NOTIFICATION AS READ
// ---------------------------------------------------

const markNotificationAsRead = async (notification) => {
    const notificationId = getNotificationId(notification);

    const alreadyRead =
        notification?.isRead === true ||
        notification?.is_read === true;

    if (!notificationId || alreadyRead) {
        return;
    }

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_BASE}/notifications/${notificationId}/read`,
            {
                method: "PUT",
                headers: {
                    Accept: "application/json",
                    ...(token
                        ? { Authorization: `Bearer ${token}` }
                        : {}),
                },
            }
        );

        const data = await readResponse(response);

        if (!response.ok) {
            throw new Error(
                getResponseMessage(
                    data,
                    "Unable to mark notification as read."
                )
            );
        }

        // Update the notification in the current page
        setNotifications((previous) =>
            previous.map((item) =>
                String(getNotificationId(item)) === String(notificationId)
                    ? { ...item, isRead: true }
                    : item
            )
        );

        // Refresh the Navbar unread count
        window.dispatchEvent(
            new Event("notifications-updated")
        );

    } catch (error) {
        console.error("Mark notification as read error:", error);
    }
};


const respondToInterviewInvitation = async (notification, response) => {
  const applicationId = getReferenceId(notification);

  try {
    if (!applicationId) {
      throw new Error("Application ID not found.");
    }

    setRespondingToInterview(applicationId);
    setInterviewResponseMessage("");

    const user = getStoredUser();
    const userEmail = user?.email || user?.user?.email;
    const token = localStorage.getItem("token");

    if (!userEmail) {
      throw new Error("Your login email could not be identified.");
    }

    const headers = {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    // Find the trainer profile using the logged-in email.
    const trainersResponse = await fetch(
      `${API_BASE}/trainers/all`,
      { headers }
    );

    const trainersData = await readResponse(trainersResponse);

    if (!trainersResponse.ok) {
      throw new Error(
        getResponseMessage(
          trainersData,
          "Unable to retrieve trainer profile."
        )
      );
    }

    const trainers = Array.isArray(trainersData)
      ? trainersData
      : trainersData?.data || [];

    const trainer = trainers.find(
      (item) =>
        item.email?.trim().toLowerCase() ===
        userEmail.trim().toLowerCase()
    );

    if (!trainer?.id) {
      throw new Error("Trainer profile not found.");
    }

    // Send ACCEPTED or REJECTED to the existing backend endpoint.
    const responseResult = await fetch(
      `${API_BASE}/job-applications/${applicationId}/interview-response?trainerId=${trainer.id}&response=${response}`,
      {
        method: "PATCH",
        headers,
      }
    );

    const result = await readResponse(responseResult);

    if (!responseResult.ok) {
      throw new Error(
        getResponseMessage(
          result,
          "Unable to submit your interview response."
        )
      );
    }

    // Update this notification locally so the buttons disappear.
    setNotifications((previous) =>
      previous.map((item) =>
        String(getNotificationId(item)) ===
        String(getNotificationId(notification))
          ? { ...item, interviewResponse: response }
          : item
      )
    );

    setInterviewResponseMessage(
      response === "ACCEPTED"
        ? "Interview invitation accepted successfully."
        : "Interview invitation rejected successfully."
    );

    window.dispatchEvent(new Event("notifications-updated"));

  } catch (err) {
    console.error("Interview response error:", err);
    setInterviewResponseMessage(err.message);
  } finally {
    setRespondingToInterview(null);
  }
};


  // ---------------------------------------------------
  // OPEN INVITATION AND FETCH JOB DETAILS
  // ---------------------------------------------------

  const openInvitation = async (notification) => {
    setSelectedInvitation(notification);

    setInvitationDetails(null);
    setJobDetails(null);
    setInvitationError("");
    setApplicationMessage("");
    setApplicationSuccess(false);
    setCoverLetter("");

    setInvitationLoading(true);

    try {
      const userId = getStoredUserId();
      const invitationId = getReferenceId(notification);
      const token = localStorage.getItem("token");

      if (!userId) {
        throw new Error(
          "Your login details were not found. Please login again."
        );
      }

      if (!invitationId) {
        throw new Error(
          "The invitation ID is missing from this notification."
        );
      }

      const headers = {
        Accept: "application/json",
        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),
      };

      // 1. Fetch the invitation saved in MySQL.
      const invitationResponse = await fetch(
        `${API_BASE}/trainers/invitations/${encodeURIComponent(
          invitationId
        )}?trainerUserId=${encodeURIComponent(userId)}`,
        { headers }
      );

      const invitationData = await readResponse(invitationResponse);

      if (!invitationResponse.ok) {
        throw new Error(
          getResponseMessage(
            invitationData,
            "Unable to load this invitation."
          )
        );
      }

      const invitation =
        invitationData?.data ?? invitationData;

      setInvitationDetails(invitation);

      const jobId = getField(invitation, "jobId", "job_id");

      if (!jobId) {
        throw new Error(
          "The invitation does not contain a job ID."
        );
      }

      // 2. Fetch the full job details.
      const jobResponse = await fetch(
        `${API_BASE}/jobs/${encodeURIComponent(jobId)}`,
        { headers }
      );

      const jobData = await readResponse(jobResponse);

      if (!jobResponse.ok) {
        throw new Error(
          getResponseMessage(jobData, "Unable to load job details.")
        );
      }

      setJobDetails(jobData?.data ?? jobData);
    } catch (err) {
      console.error("Invitation details error:", err);
      setInvitationError(
        err?.message || "Unable to load invitation details."
      );
    } finally {
      setInvitationLoading(false);
    }
  };

  // ---------------------------------------------------
  // CLOSE MODAL
  // ---------------------------------------------------

  const closeInvitation = () => {
    if (applying) return;

    setSelectedInvitation(null);
    setInvitationDetails(null);
    setJobDetails(null);
    setInvitationError("");
    setApplicationMessage("");
    setApplicationSuccess(false);
    setCoverLetter("");
  };

  // ---------------------------------------------------
  // APPLY FOR JOB
  // This function runs ONLY when Apply Now is clicked.
  // ---------------------------------------------------

 
const applyForInvitedJob = async () => {
  if (applying || applicationSuccess) return;

  if (!invitationDetails || !jobDetails) {
    setApplicationMessage("Job details are not available yet.");
    return;
  }

  const jobId = getField(
    invitationDetails,
    "jobId",
    "job_id"
  );

  const trainerId = getField(
    invitationDetails,
    "trainerId",
    "trainer_id"
  );

  if (!jobId || !trainerId) {
    setApplicationMessage(
      "The job ID or trainer profile ID is missing."
    );
    return;
  }

  try {
    setApplying(true);
    setApplicationMessage("");

    const token = localStorage.getItem("token");

    const headers = {
      Accept: "application/json",
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
    };

    // 1. Check for an existing application.
    const checkResponse = await fetch(
      `${API_BASE}/job-applications/check?jobId=${encodeURIComponent(
        jobId
      )}&trainerId=${encodeURIComponent(trainerId)}`,
      { headers }
    );

    const checkResult = await readResponse(checkResponse);

    if (!checkResponse.ok) {
      throw new Error(
        getResponseMessage(
          checkResult,
          "Could not check your application status."
        )
      );
    }

    if (checkResult.applied === true) {
      setApplicationSuccess(true);
      setApplicationMessage(
        "You have already applied for this job."
      );
      return;
    }

    // 2. Submit only if no application exists.
    const response = await fetch(
      `${API_BASE}/job-applications`,
      {
        method: "POST",
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobId: Number(jobId),
          trainerId: Number(trainerId),
          coverLetter: coverLetter.trim(),
          resumeName: "",
        }),
      }
    );

    const result = await readResponse(response);

    if (!response.ok) {
      if (response.status === 409) {
        setApplicationSuccess(true);
        setApplicationMessage(
          "You have already applied for this job."
        );
        return;
      }

      throw new Error(
        getResponseMessage(
          result,
          `Application failed (${response.status}).`
        )
      );
    }

    setApplicationSuccess(true);
    setApplicationMessage(
      getResponseMessage(
        result,
        "Application submitted successfully!"
      )
    );
  } catch (err) {
    console.error("Job application error:", err);

    setApplicationSuccess(false);
    setApplicationMessage(
      err?.message || "Unable to submit your application."
    );
  } finally {
    setApplying(false);
  }
};


  const invitations = notifications.filter(isInvitation);

  // ---------------------------------------------------
  // UI
  // ---------------------------------------------------

  return (
    <div className="tn-page">
      <style>{`
        
/* =========================================
   WORKDO HOME — PREMIUM EDITION
   TRAINER NOTIFICATIONS
========================================= */

.tn-page {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 32px;
  margin-top: 60px;
  background: #F4F7FC;
  color: #183153;
  font-family: Inter, Arial, sans-serif;
}

.tn-container {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
}

/* HEADER */

.tn-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.tn-heading {
  display: flex;
  align-items: center;
  gap: 15px;
}

.tn-heading-icon {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 15px;
  color: #FFFFFF;
  background: linear-gradient(135deg, #0B2D6B, #1E63E9);
  box-shadow: 0 7px 18px rgba(30, 99, 233, 0.2);
}

.tn-heading h1 {
  margin: 0;
  color: #0B2D6B;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.tn-heading p {
  margin: 6px 0 0;
  color: #718096;
  font-size: 13px;
  line-height: 1.5;
}

.tn-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* BUTTONS */

.tn-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  border: 1px solid #DCE6F5;
  border-radius: 9px;
  background: #FFFFFF;
  color: #0B2D6B;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.tn-button:hover:not(:disabled) {
  background: #EDF4FF;
  border-color: #1E63E9;
}

.tn-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* SUMMARY CARDS */

.tn-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 26px;
}

.tn-summary-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px;
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid #E3EAF5;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(11, 45, 107, 0.045);
}

.tn-summary-card::after {
  content: "";
  position: absolute;
  right: -22px;
  top: -25px;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: rgba(30, 99, 233, 0.055);
}

.tn-summary-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 13px;
  color: #1E63E9;
  background: #EAF1FF;
}

.tn-summary-card strong {
  display: block;
  color: #0B2D6B;
  font-size: 26px;
  font-weight: 800;
}

.tn-summary-card span {
  display: block;
  margin-top: 3px;
  color: #718096;
  font-size: 12px;
  font-weight: 600;
}

/* MAIN SECTIONS */

.tn-section {
  margin-bottom: 24px;
  padding: 24px;
  background: #FFFFFF;
  border: 1px solid #E3EAF5;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(11, 45, 107, 0.04);
}

.tn-section-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 20px;
  padding-bottom: 15px;
  color: #0B2D6B;
  border-bottom: 1px solid #EAF0F8;
  font-size: 18px;
  font-weight: 800;
}

.tn-section-heading svg {
  color: #1E63E9;
}

/* NOTIFICATION LIST */

.tn-list {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.tn-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 18px;
  border: 1px solid #E4EBF6;
  border-radius: 12px;
  background: #FBFCFF;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.tn-item:hover {
  border-color: #AFC9F8;
  background: #F5F8FF;
}

.tn-item-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 12px;
  color: #1E63E9;
  background: #EAF1FF;
}

.tn-item-body {
  min-width: 0;
  flex: 1;
}

.tn-item h3 {
  margin: 0 0 7px;
  color: #0B2D6B;
  font-size: 14px;
  font-weight: 750;
  line-height: 1.45;
}

.tn-item p {
  margin: 0;
  color: #64748B;
  font-size: 13px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.tn-date {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  color: #8997AA;
  font-size: 11px;
  font-weight: 500;
}

.tn-date svg {
  color: #1E63E9;
}

/* VIEW INVITATION */

.tn-view-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 14px;
  padding: 10px 15px;
  color: #FFFFFF;
  background: #1E63E9;
  border: none;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.tn-view-button:hover {
  background: #0B2D6B;
}

/* EMPTY, ERROR AND LOADING STATES */

.tn-empty,
.tn-error,
.tn-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 190px;
  padding: 28px;
  border: 1px dashed #C8D8F0;
  border-radius: 12px;
  background: #F8FAFF;
  text-align: center;
}

.tn-empty svg,
.tn-loading svg {
  color: #1E63E9;
}

.tn-empty h3,
.tn-loading h3 {
  margin: 0;
  color: #0B2D6B;
  font-size: 15px;
  font-weight: 750;
}

.tn-empty p,
.tn-loading p {
  max-width: 420px;
  margin: 0;
  color: #718096;
  font-size: 12px;
  line-height: 1.6;
}

.tn-error {
  color: #B42318;
  border-color: #F3C5C2;
  background: #FFF8F7;
}

.tn-error p {
  margin: 0;
  overflow-wrap: anywhere;
}

/* SPINNER */

.tn-spin {
  animation: tn-spin 1s linear infinite;
}

@keyframes tn-spin {
  to {
    transform: rotate(360deg);
  }
}

/* INVITATION MODAL */

.tn-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(5, 25, 60, 0.65);
  overflow-y: auto;
  backdrop-filter: blur(4px);
}

.tn-modal {
  box-sizing: border-box;
  width: min(640px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 27px;
  border: 1px solid #E3EAF5;
  border-radius: 17px;
  background: #FFFFFF;
  box-shadow: 0 22px 65px rgba(5, 25, 60, 0.25);
}

.tn-modal h2 {
  margin: 0 0 14px;
  color: #0B2D6B;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.4;
}

.tn-modal p {
  color: #52647D;
  font-size: 13px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.tn-modal-date {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 15px 0;
  color: #8291A7;
  font-size: 12px;
}

.tn-modal-date svg {
  color: #1E63E9;
}

/* JOB DETAILS */

.tn-job-details {
  margin: 16px 0 20px;
  padding: 19px;
  border: 1px solid #DCE7F8;
  border-radius: 12px;
  background: #F7FAFF;
}

.tn-job-details h3 {
  margin: 0 0 14px;
  color: #0B2D6B;
  font-size: 18px;
  font-weight: 800;
}

.tn-job-details p {
  margin: 10px 0;
  line-height: 1.65;
}

.tn-job-meta {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.tn-job-meta svg {
  flex-shrink: 0;
  margin-top: 4px;
  color: #1E63E9;
}

.tn-job-details strong,
.tn-modal strong {
  color: #0B2D6B;
}

/* COVER LETTER */

.tn-cover-label {
  display: block;
  margin: 14px 0 8px;
  color: #0B2D6B;
  font-size: 13px;
  font-weight: 750;
}

.tn-cover-input {
  box-sizing: border-box;
  width: 100%;
  min-height: 110px;
  padding: 13px;
  border: 1px solid #D5E0F0;
  border-radius: 9px;
  background: #FFFFFF;
  color: #183153;
  font: inherit;
  font-size: 13px;
  line-height: 1.6;
  resize: vertical;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.tn-cover-input::placeholder {
  color: #9AA8BA;
}

.tn-cover-input:focus {
  outline: none;
  border-color: #1E63E9;
  box-shadow: 0 0 0 3px rgba(30, 99, 233, 0.12);
}

/* MODAL ACTIONS */

.tn-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 20px;
  padding-top: 17px;
  border-top: 1px solid #EAF0F8;
}

.tn-apply-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border: none;
  border-radius: 9px;
  background: linear-gradient(135deg, #FF8A00, #FF5A00);
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 750;
  cursor: pointer;
  transition: background 0.2s ease;
}

.tn-apply-button:hover:not(:disabled) {
  background: linear-gradient(135deg, #FF5A00, #E84A00);
}

.tn-apply-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* APPLICATION MESSAGES */

.tn-application-success {
  padding: 12px;
  border: 1px solid #B7E4C7;
  border-radius: 8px;
  background: #F0FBF4;
  color: #176534 !important;
}

.tn-application-error {
  padding: 12px;
  border: 1px solid #F3C5C2;
  border-radius: 8px;
  background: #FFF5F4;
  color: #B42318 !important;
}

/* ACCESSIBILITY */

.tn-page button:focus-visible {
  outline: 3px solid rgba(30, 99, 233, 0.3);
  outline-offset: 3px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 768px) {
  .tn-page {
    padding: 22px 18px;
  }

  .tn-header {
    align-items: flex-start;
  }

  .tn-heading h1 {
    font-size: 24px;
  }

  .tn-section {
    padding: 19px;
  }
}

@media (max-width: 650px) {
  .tn-page {
    padding: 16px 12px;
    margin-top: 60px;
  }

  .tn-header {
    flex-direction: column;
    align-items: stretch;
  }

  .tn-heading h1 {
    font-size: 21px;
  }

  .tn-heading-icon {
    width: 46px;
    height: 46px;
  }

  .tn-actions {
    width: 100%;
  }

  .tn-actions .tn-button {
    flex: 1;
  }

  .tn-summary {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .tn-summary-card {
    padding: 17px;
  }

  .tn-section {
    padding: 15px;
  }

  .tn-item {
    gap: 11px;
    padding: 13px;
  }

  .tn-item-icon {
    width: 38px;
    height: 38px;
  }

  .tn-modal {
    padding: 19px;
  }

  .tn-modal-actions {
    flex-direction: column-reverse;
  }

  .tn-modal-actions button {
    width: 100%;
  }
}

@media (max-width: 380px) {
  .tn-heading {
    align-items: flex-start;
  }

  .tn-heading h1 {
    font-size: 19px;
  }

  .tn-item {
    flex-direction: column;
  }
}

      `}</style>

      <div className="tn-container">
        <header className="tn-header">
          <div className="tn-heading">
            <div className="tn-heading-icon">
              <Bell size={24} />
            </div>

            <div>
              <h1>Notifications</h1>
              <p>
                View partner invitations and updates about your training profile.
              </p>
            </div>
          </div>

          <div className="tn-actions">
            <button
              type="button"
              className="tn-button"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={15} />
              Back
            </button>

            <button
              type="button"
              className="tn-button"
              onClick={() => loadNotifications(true)}
              disabled={refreshing}
            >
              <RefreshCw
                size={15}
                className={refreshing ? "tn-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </header>

        <div className="tn-summary">
          <div className="tn-summary-card">
            <div className="tn-summary-icon">
              <Bell size={21} />
            </div>

            <div>
              <strong>{notifications.length}</strong>
              <span>Total notifications</span>
            </div>
          </div>

          <div className="tn-summary-card">
            <div className="tn-summary-icon">
              <BriefcaseBusiness size={21} />
            </div>

            <div>
              <strong>{invitations.length}</strong>
              <span>Invitations received</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="tn-loading">
            <RefreshCw size={27} className="tn-spin" />
            <h3>Loading notifications</h3>
            <p>Fetching notifications for your trainer account.</p>
          </div>
        ) : error ? (
          <div className="tn-error">
            <AlertCircle size={26} />
            <strong>Unable to load notifications</strong>
            <p>{error}</p>
            <p>
              Check that the backend provides GET
              {" "}/api/notifications/user/{`{userId}`}.
            </p>

            <button
              type="button"
              className="tn-button"
              onClick={() => loadNotifications(true)}
              disabled={refreshing}
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <section className="tn-section">
              <h2 className="tn-section-heading">
                <BriefcaseBusiness size={20} />
                Invitations Received
              </h2>

              {invitations.length === 0 ? (
                <div className="tn-empty">
                  <Inbox size={32} />
                  <h3>No invitations yet</h3>
                  <p>
                    Partner invitations will appear here when they are sent
                    to your trainer account.
                  </p>
                </div>
              ) : (
                <div className="tn-list">
                  {invitations.map((item, index) => (
                    <article
                      className="tn-item"
                      key={getNotificationId(item) ?? index}
                    >
                      <div className="tn-item-icon">
                        <BriefcaseBusiness size={20} />
                      </div>

                      <div className="tn-item-body">
                        <h3>{getTitle(item)}</h3>
                        <p>{getMessage(item)}</p>

                        <div className="tn-date">
                          <CalendarDays size={13} />
                          {getCreatedAt(item)}
                        </div>

                      
                       <button
  type="button"
  className="tn-view-button"
  onClick={async () => {
    await markNotificationAsRead(item);
    openInvitation(item);
  }}
>
  <Eye size={14} />
  View Invitation
</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="tn-section">
              <h2 className="tn-section-heading">
                <Bell size={20} />
                All Notifications
              </h2>

              {notifications.length === 0 ? (
                <div className="tn-empty">
                  <Inbox size={32} />
                  <h3>No notifications yet</h3>
                  <p>
                    New invitations and account updates will appear here.
                  </p>
                </div>
              ) : (
                <div className="tn-list">
  {notifications.map((item, index) => {
    console.log("INTERVIEW CHECK:", {
      title: getTitle(item),
      type: getNotificationType(item),
      referenceType: getReferenceType(item),
      referenceId: getReferenceId(item),
      isInterview: isInterviewInvitation(item),
    });

    return (
      <article
        className="tn-item"
        key={getNotificationId(item) ?? `all-${index}`}
      >
        <div className="tn-item-icon">
          <Bell size={20} />
        </div>

        <div className="tn-item-body">
          <h3>{getTitle(item)}</h3>
          <p>{getMessage(item)}</p>

          <div className="tn-date">
            <CalendarDays size={13} />
            {getCreatedAt(item)}
          </div>

          {isInterviewInvitation(item) && (
            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "14px",
              }}
            >
             {!["ACCEPTED", "REJECTED"].includes(
  getInterviewResponse(item)
) ? (
  <>
    <button
      type="button"
      onClick={() =>
        respondToInterviewInvitation(item, "ACCEPTED")
      }
      disabled={
        respondingToInterview === getReferenceId(item)
      }
      style={{
        padding: "11px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#16834A",
        color: "#FFFFFF",
        fontWeight: 700,
        fontSize: "13px",
        cursor: "pointer",
        opacity:
          respondingToInterview === getReferenceId(item)
            ? 0.6
            : 1,
      }}
    >
      {respondingToInterview === getReferenceId(item)
        ? "Please wait..."
        : "Accept Interview"}
    </button>
{interviewResponseMessage && (
  <p
    role="status"
    style={{
      marginTop: "12px",
      color: interviewResponseMessage.toLowerCase().includes("successfully")
        ? "#16834A"
        : "#D92D20",
      fontSize: "13px",
      fontWeight: 600,
    }}
  >
    {interviewResponseMessage}
  </p>
)}
    <button
      type="button"
      onClick={() =>
        respondToInterviewInvitation(item, "REJECTED")
      }
      disabled={
        respondingToInterview === getReferenceId(item)
      }
      style={{
        padding: "11px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#D92D20",
        color: "#FFFFFF",
        fontWeight: 700,
        fontSize: "13px",
        cursor: "pointer",
        opacity:
          respondingToInterview === getReferenceId(item)
            ? 0.6
            : 1,
      }}
    >
      Reject Interview
    </button>
  </>

  
) : (
                <strong
  style={{
    color:
      getInterviewResponse(item) === "ACCEPTED"
        ? "#16834A"
        : "#D92D20",
    fontSize: "13px",
  }}
>
  Interview {getInterviewResponse(item).toLowerCase()}
</strong>
              )}
            </div>
          )}
        </div>
      </article>
    );
  })}
</div>
              )}
            </section>
          </>
        )}
      </div>

      {/* INVITATION DETAILS MODAL */}

      {selectedInvitation && (
        <div
          className="tn-modal-overlay"
          onClick={closeInvitation}
        >
          <div
            className="tn-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <h2>{getTitle(selectedInvitation)}</h2>

            <div className="tn-modal-date">
              <CalendarDays size={15} />
              {getCreatedAt(selectedInvitation)}
            </div>

            {invitationLoading ? (
              <div className="tn-loading">
                <RefreshCw size={24} className="tn-spin" />
                <h3>Loading job details...</h3>
                <p>Retrieving the invitation and job information.</p>
              </div>
            ) : invitationError ? (
              <div className="tn-error">
                <AlertCircle size={22} />
                <p>{invitationError}</p>

                <button
                  type="button"
                  className="tn-button"
                  onClick={() => openInvitation(selectedInvitation)}
                >
                  Try again
                </button>
              </div>
            ) : jobDetails ? (
              <>
                <div className="tn-job-details">
                  <h3>{getJobTitle(jobDetails)}</h3>

                  <p className="tn-job-meta">
                    <MapPin size={16} />
                    <span>
                      <strong>Location:</strong>{" "}
                      {getJobLocation(jobDetails)}
                    </span>
                  </p>

                  {getJobSalary(jobDetails) && (
                    <p className="tn-job-meta">
                      <IndianRupee size={16} />
                      <span>
                        <strong>Salary / Stipend:</strong>{" "}
                        {formatValue(getJobSalary(jobDetails))}
                      </span>
                    </p>
                  )}

                  {getJobType(jobDetails) && (
                    <p>
                      <strong>Job type:</strong>{" "}
                      {formatValue(getJobType(jobDetails))}
                    </p>
                  )}

                  {getJobSkills(jobDetails) && (
                    <p>
                      <strong>Required skills:</strong>{" "}
                      {formatValue(getJobSkills(jobDetails))}
                    </p>
                  )}

                  {getField(
                    jobDetails,
                    "qualification",
                    "qualifications",
                    "education"
                  ) && (
                    <p>
                      <strong>Qualification:</strong>{" "}
                      {formatValue(
                        getField(
                          jobDetails,
                          "qualification",
                          "qualifications",
                          "education"
                        )
                      )}
                    </p>
                  )}

                  {getField(
                    jobDetails,
                    "experience",
                    "experienceRequired",
                    "experience_required"
                  ) && (
                    <p>
                      <strong>Experience:</strong>{" "}
                      {formatValue(
                        getField(
                          jobDetails,
                          "experience",
                          "experienceRequired",
                          "experience_required"
                        )
                      )}
                    </p>
                  )}

                  <p>
                    <strong>Description:</strong>
                    <br />
                    {getJobDescription(jobDetails)}
                  </p>
                </div>

                {getField(
                  invitationDetails,
                  "invitationMessage",
                  "invitation_message"
                ) && (
                  <p>
                    <strong>Partner's message:</strong>{" "}
                    {getField(
                      invitationDetails,
                      "invitationMessage",
                      "invitation_message"
                    )}
                  </p>
                )}

                <label
                  className="tn-cover-label"
                  htmlFor="tn-cover-letter"
                >
                  Cover letter (optional)
                </label>

                <textarea
                  id="tn-cover-letter"
                  className="tn-cover-input"
                  rows={4}
                  placeholder="Introduce yourself and explain your interest in this opportunity..."
                  value={coverLetter}
                  onChange={(event) =>
                    setCoverLetter(event.target.value)
                  }
                  disabled={applying || applicationSuccess}
                />

                {applicationMessage && (
                  <p
                    className={
                      applicationSuccess
                        ? "tn-application-success"
                        : "tn-application-error"
                    }
                    role="status"
                  >
                    {applicationMessage}
                  </p>
                )}

                <div className="tn-modal-actions">
                  <button
                    type="button"
                    className="tn-button"
                    onClick={closeInvitation}
                    disabled={applying}
                  >
                    <X size={15} />
                    Close
                  </button>

                  <button
                    type="button"
                    className="tn-apply-button"
                    onClick={applyForInvitedJob}
                    disabled={
                      applying ||
                      invitationLoading ||
                      applicationSuccess
                    }
                  >
                    <Send size={15} />
                    {applying
                      ? "Submitting..."
                      : applicationSuccess
                        ? "Applied"
                        : "Apply Now"}
                  </button>
                </div>
              </>
            ) : (
              <p>Job details are unavailable.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
