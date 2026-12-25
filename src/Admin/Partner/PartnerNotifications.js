
import React, { useEffect, useState } from "react";
// import PartnerHeader from "../../component/PartnerHeader";
// import PartnerFooter from "../../component/PartnerFooter";

// IMPORTANT:
// Set this to the same backend URL used in your authService.js.
// Change the port if your Spring Boot backend uses a different port.
const API_BASE_URL = "https://freelance.certedtechnologies.com";

function getTimeAgo(dateValue) {
    if (!dateValue) return "";

    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "";

    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;

    return date.toLocaleDateString();
}

function PartnerNotifications() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    let user = {};
    try {
        user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        user = {};
    }

    const userId = user.id;

    // Load notifications belonging to the logged-in user.
    useEffect(() => {
        const fetchNotifications = async () => {
            if (!token || !userId) {
                setError("Please login again to view your notifications.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${API_BASE_URL}/api/notifications/user/${userId}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Unable to load notifications (${response.status}).`
                    );
                }

                const data = await response.json();

                const notificationList = Array.isArray(data)
                    ? data
                    : data.content || data.notifications || [];

                setNotifications(notificationList);
            } catch (err) {
                console.error("Notification loading error:", err);
                setError(err.message || "Unable to load notifications.");
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, [token, userId]);

    // Mark a notification as read in the backend.
    const markRead = async (notification) => {
        if (notification.isRead || notification.read) return;

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/notifications/${notification.id}/read`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Unable to mark notification as read.");
            }

            setNotifications((previous) =>
                previous.map((item) =>
                    item.id === notification.id
                        ? { ...item, isRead: true, read: true }
                        : item
                )
            );
        } catch (err) {
            console.error("Mark notification read error:", err);
        }
    };

    return (
    <div className="partner-notifications-page">
        <h1>Notifications</h1>

        <p className="notification-subtitle">
            Latest updates and notifications.
        </p>

        {loading && (
            <div className="notification-message">
                Loading notifications...
            </div>
        )}

        {!loading && error && (
            <div className="notification-error">
                {error}
            </div>
        )}

        {!loading && !error && notifications.length === 0 && (
            <div className="notification-empty">
                <div className="empty-icon">🔔</div>
                <h3>No notifications yet</h3>
                <p>
                    You will see updates about your jobs and requests here.
                </p>
            </div>
        )}

        {!loading && !error && notifications.length > 0 && (
            <div className="notification-list">
                {notifications.map((item) => {
                    const isRead = Boolean(item.isRead ?? item.read);

                    return (
                        <div
                            className={`notification-card ${
                                isRead ? "read" : "unread"
                            }`}
                            key={item.id}
                            onClick={() => markRead(item)}
                        >
                            <div className="notification-icon">
                                🔔
                            </div>

                            <div className="notification-content">
                                <h3>{item.title}</h3>
                                <p>{item.message}</p>
                                <small>
                                    {getTimeAgo(item.createdAt)}
                                </small>
                            </div>

                            {!isRead && (
                                <span className="notification-dot" />
                            )}
                        </div>
                    );
                })}
            </div>
        )}

        <style>{`
            .partner-notifications-page {
                padding: 30px;
                background: #f8fafc;
                min-height: 100vh;
            }

            .partner-notifications-page h1 {
                margin: 0 0 5px;
                color: #1e293b;
                font-size: 26px;
            }

            .notification-subtitle {
                color: #64748b;
                margin: 0;
            }

            .notification-list {
                margin-top: 25px;
                max-width: 900px;
            }

            .notification-card {
                display: flex;
                align-items: flex-start;
                gap: 15px;
                padding: 18px;
                margin-bottom: 12px;
                border-radius: 10px;
                background: white;
                cursor: pointer;
                box-shadow: 0 3px 12px rgba(0,0,0,.05);
                position: relative;
            }

            .notification-card.unread {
                border-left: 4px solid #0B2D6B;
            }

            .notification-card.read {
                opacity: .75;
            }

            .notification-icon {
                width: 40px;
                height: 40px;
                flex-shrink: 0;
                border-radius: 50%;
                background: #eee7fa;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .notification-content {
                flex: 1;
            }

            .notification-content h3 {
                margin: 0 0 5px;
                color: #1e293b;
                font-size: 15px;
            }

            .notification-content p {
                margin: 0 0 7px;
                color: #64748b;
                font-size: 14px;
            }

            .notification-content small {
                color: #94a3b8;
            }

            .notification-dot {
                width: 9px;
                height: 9px;
                flex-shrink: 0;
                background: #0B2D6B;
                border-radius: 50%;
            }

            .notification-message,
            .notification-empty,
            .notification-error {
                margin-top: 25px;
                padding: 25px;
                background: white;
                border-radius: 10px;
                color: #64748b;
            }

            .notification-empty {
                text-align: center;
            }

            .notification-empty h3 {
                color: #334155;
            }

            .notification-error {
                color: #b91c1c;
            }

            .empty-icon {
                font-size: 30px;
            }

            @media (max-width: 600px) {
                .partner-notifications-page {
                    padding: 20px 14px;
                }
            }
        `}</style>
    </div>
);
}

export default PartnerNotifications;
