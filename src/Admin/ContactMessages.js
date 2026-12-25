import React, { useEffect, useMemo, useState } from "react";
import {
  Mail,
  Search,
  RefreshCw,
  Eye,
  CheckCircle2,
  Clock3,
  MessageSquare,
  X,
} from "lucide-react";

import "./ContactMessages.css";

const API_URL = "https://freelance.certedtechnologies.com/api/contact-messages";

function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Authentication token not found. Please login again.");
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || `Unable to load messages. Status: ${response.status}`
        );
      }

      setMessages(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error("Contact Messages Error:", err);
      setError(err.message || "Unable to load contact messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(item.name || "").toLowerCase().includes(searchText) ||
        String(item.email || "").toLowerCase().includes(searchText) ||
        String(item.enquiry || "").toLowerCase().includes(searchText) ||
        String(item.message || "").toLowerCase().includes(searchText);

      const matchesStatus =
        filterStatus === "ALL" ||
        String(item.status || "NEW").toUpperCase() === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [messages, search, filterStatus]);

  const updateStatus = async (messageId, status) => {
    try {
      setUpdatingId(messageId);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/${messageId}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to update message status."
        );
      }

      setMessages((prev) =>
        prev.map((item) =>
          item.contactMessageId === messageId
            ? { ...item, status }
            : item
        )
      );

      setSelectedMessage((prev) =>
        prev && prev.contactMessageId === messageId
          ? { ...prev, status }
          : prev
      );
    } catch (err) {
      console.error("Status Update Error:", err);
      alert(err.message || "Unable to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const statusCounts = {
    ALL: messages.length,
    NEW: messages.filter(
      (item) => String(item.status || "NEW").toUpperCase() === "NEW"
    ).length,
    READ: messages.filter(
      (item) => String(item.status || "").toUpperCase() === "READ"
    ).length,
    RESOLVED: messages.filter(
      (item) => String(item.status || "").toUpperCase() === "RESOLVED"
    ).length,
  };

  return (
    <div className="admin-contact-messages">
      <div className="contact-messages-header">
        <div>
          <span className="contact-messages-eyebrow">
            ADMIN MANAGEMENT
          </span>

          <h1>Contact Messages</h1>

          <p>
            Manage enquiries submitted through the WorkDo Freelance
            Contact Us form.
          </p>
        </div>

        <button
          className="contact-refresh-button"
          onClick={fetchMessages}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="contact-message-stats">
        <div className="contact-stat-card">
          <div className="contact-stat-icon total">
            <Mail size={22} />
          </div>
          <div>
            <span>Total Messages</span>
            <h2>{loading ? "..." : statusCounts.ALL}</h2>
          </div>
        </div>

        <div className="contact-stat-card">
          <div className="contact-stat-icon new">
            <Clock3 size={22} />
          </div>
          <div>
            <span>New</span>
            <h2>{loading ? "..." : statusCounts.NEW}</h2>
          </div>
        </div>

        <div className="contact-stat-card">
          <div className="contact-stat-icon read">
            <Eye size={22} />
          </div>
          <div>
            <span>Read</span>
            <h2>{loading ? "..." : statusCounts.READ}</h2>
          </div>
        </div>

        <div className="contact-stat-card">
          <div className="contact-stat-icon resolved">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Resolved</span>
            <h2>{loading ? "..." : statusCounts.RESOLVED}</h2>
          </div>
        </div>
      </div>

      <div className="contact-messages-panel">
        <div className="contact-messages-toolbar">
          <div className="contact-search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search name, email, enquiry or message..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="contact-status-filter"
          >
            <option value="ALL">All Messages</option>
            <option value="NEW">New</option>
            <option value="READ">Read</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>

        {error && (
          <div className="contact-messages-error">
            {error}
            <button onClick={fetchMessages}>Try Again</button>
          </div>
        )}

        {loading ? (
          <div className="contact-messages-empty">
            Loading contact messages...
          </div>
        ) : !error && filteredMessages.length === 0 ? (
          <div className="contact-messages-empty">
            <MessageSquare size={38} />
            <h3>No messages found</h3>
            <p>New Contact Us submissions will appear here.</p>
          </div>
        ) : (
          <div className="contact-messages-table-wrapper">
            <table className="contact-messages-table">
              <thead>
                <tr>
                  <th>CONTACT</th>
                  <th>ENQUIRY</th>
                  <th>MESSAGE</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredMessages.map((item) => {
                  const status = String(item.status || "NEW").toUpperCase();

                  return (
                    <tr key={item.contactMessageId}>
                      <td>
                        <div className="contact-person">
                          <strong>{item.name}</strong>
                          <span>{item.email}</span>
                          <span>{item.phone || "No phone provided"}</span>
                        </div>
                      </td>

                      <td>
                        <span className="contact-enquiry-badge">
                          {item.enquiry}
                        </span>
                      </td>

                      <td>
                        <div className="contact-message-preview">
                          {item.message}
                        </div>
                      </td>

                      <td>{formatDate(item.createdAt)}</td>

                      <td>
                        <span className={`contact-status-badge ${status.toLowerCase()}`}>
                          {status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="contact-view-button"
                          onClick={() => setSelectedMessage(item)}
                          title="View message"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="contact-messages-footer">
          Showing {filteredMessages.length} of {messages.length} messages
        </div>
      </div>

      {selectedMessage && (
        <div
          className="contact-message-modal-overlay"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="contact-message-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="contact-message-modal-header">
              <div>
                <span className="contact-messages-eyebrow">
                  MESSAGE DETAILS
                </span>
                <h2>{selectedMessage.name}</h2>
              </div>

              <button
                className="contact-modal-close"
                onClick={() => setSelectedMessage(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="contact-message-detail-grid">
              <div>
                <span>Email</span>
                <strong>{selectedMessage.email}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{selectedMessage.phone || "Not provided"}</strong>
              </div>

              <div>
                <span>Enquiry</span>
                <strong>{selectedMessage.enquiry}</strong>
              </div>

              <div>
                <span>Submitted</span>
                <strong>{formatDate(selectedMessage.createdAt)}</strong>
              </div>
            </div>

            <div className="contact-message-full">
              <span>Message</span>
              <p>{selectedMessage.message}</p>
            </div>

            <div className="contact-message-modal-footer">
              <label>
                Update Status
                <select
                  value={selectedMessage.status || "NEW"}
                  onChange={(e) =>
                    updateStatus(
                      selectedMessage.contactMessageId,
                      e.target.value
                    )
                  }
                  disabled={updatingId === selectedMessage.contactMessageId}
                >
                  <option value="NEW">New</option>
                  <option value="READ">Read</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              </label>

              <button
                className="contact-modal-done"
                onClick={() => setSelectedMessage(null)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactMessages;