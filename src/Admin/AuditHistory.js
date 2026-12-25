
import React, { useEffect, useState } from "react";
import axios from "axios";
import { RefreshCw, History, AlertCircle } from "lucide-react";

const API_URL = "https://freelance.certedtechnologies.com/api/admin/audit-history";

function AuditHistory() {
    const [auditLogs, setAuditLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchAuditLogs = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const response = await axios.get(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setAuditLogs(
                Array.isArray(response.data) ? response.data : []
            );
        } catch (err) {
            console.error("Audit history error:", err);

            if (err.response?.status === 401 ||
                err.response?.status === 403) {
                setError("You are not authorized to view audit history. Please login as Admin.");
            } else {
                setError(
                    err.response?.data?.message ||
                    "Unable to load audit history. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAuditLogs();
    }, []);

    const formatDate = (date) => {
        if (!date) return "—";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return date;

        return parsedDate.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const getStatusStyle = (status) => {
        const value = (status || "").toUpperCase();

        if (value === "APPROVED" || value === "ACTIVE") {
            return {
                background: "#dcfce7",
                color: "#166534"
            };
        }

        if (value === "REJECTED" || value === "INACTIVE") {
            return {
                background: "#fee2e2",
                color: "#991b1b"
            };
        }

        return {
            background: "#f3e8ff",
            color: "#6b21a8"
        };
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h2 style={styles.heading}>
                        <History size={25} />
                        Audit History
                    </h2>

                    <p style={styles.subtitle}>
                        Track administrative status changes and their history.
                    </p>
                </div>

                <button
                    onClick={fetchAuditLogs}
                    style={styles.refreshButton}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div style={styles.summary}>
                <div>
                    <span style={styles.summaryLabel}>
                        Total Audit Records
                    </span>

                    <h2 style={styles.count}>
                        {auditLogs.length}
                    </h2>
                </div>

                <History size={32} color="#6d28d9" />
            </div>

            {loading ? (
                <div style={styles.message}>
                    Loading audit history...
                </div>
            ) : error ? (
                <div style={styles.error}>
                    <AlertCircle size={20} />
                    {error}
                </div>
            ) : auditLogs.length === 0 ? (
                <div style={styles.message}>
                    No audit records found.
                </div>
            ) : (
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Admin / Actor</th>
                                <th style={styles.th}>Date & Time</th>
                                <th style={styles.th}>Entity</th>
                                <th style={styles.th}>Entity ID</th>
                                <th style={styles.th}>Old Status</th>
                                <th style={styles.th}>New Status</th>
                                <th style={styles.th}>Reason</th>
                            </tr>
                        </thead>

                        <tbody>
                            {auditLogs.map((log) => (
                                <tr key={log.id}>
                                    <td style={styles.td}>
                                        {log.actor || "—"}
                                    </td>

                                    <td style={styles.td}>
                                        {formatDate(log.timestamp)}
                                    </td>

                                    <td style={styles.td}>
                                        {log.entity || "—"}
                                    </td>

                                    <td style={styles.td}>
                                        {log.entityId ?? "—"}
                                    </td>

                                    <td style={styles.td}>
                                        <span
                                            style={{
                                                ...styles.badge,
                                                ...getStatusStyle(log.oldStatus)
                                            }}
                                        >
                                            {log.oldStatus || "—"}
                                        </span>
                                    </td>

                                    <td style={styles.td}>
                                        <span
                                            style={{
                                                ...styles.badge,
                                                ...getStatusStyle(log.newStatus)
                                            }}
                                        >
                                            {log.newStatus || "—"}
                                        </span>
                                    </td>

                                    <td style={styles.td}>
                                        {log.reason || "—"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        padding: "25px",
        width: "100%",
        boxSizing: "border-box",
        background: "#f8f7fb",
        minHeight: "100vh"
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "15px",
        flexWrap: "wrap",
        marginBottom: "25px"
    },
    heading: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        color: "#2B0C61",
        fontSize: "25px",
        margin: "0 0 8px"
    },
    subtitle: {
        color: "#716984",
        margin: 0,
        fontSize: "14px"
    },
    refreshButton: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 17px",
        background: "#0B2D6B",
        color: "#fff",
        border: "none",
        borderRadius: "7px",
        cursor: "pointer"
    },
    summary: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
        border: "1px solid #E7DEF3",
        borderRadius: "10px",
        padding: "20px",
        maxWidth: "260px",
        marginBottom: "25px"
    },
    summaryLabel: {
        color: "#716984",
        fontSize: "13px"
    },
    count: {
        color: "#0B2D6B",
        fontSize: "28px",
        margin: "8px 0 0"
    },
    tableWrapper: {
        width: "100%",
        overflowX: "auto",
        background: "#fff",
        borderRadius: "10px",
        border: "1px solid #E7DEF3"
    },
    table: {
        width: "100%",
        minWidth: "1000px",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    th: {
        background: "#f1ebfa",
        color: "#2B0C61",
        padding: "15px",
        fontSize: "13px",
        whiteSpace: "nowrap"
    },
    td: {
        padding: "15px",
        borderBottom: "1px solid #eee",
        color: "#444",
        fontSize: "13px",
        verticalAlign: "top"
    },
    badge: {
        display: "inline-block",
        padding: "5px 9px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: "600",
        whiteSpace: "nowrap"
    },
    message: {
        background: "#fff",
        padding: "35px",
        textAlign: "center",
        borderRadius: "10px",
        color: "#716984"
    },
    error: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: "#fee2e2",
        color: "#991b1b",
        padding: "18px",
        borderRadius: "8px"
    }
};

export default AuditHistory;
