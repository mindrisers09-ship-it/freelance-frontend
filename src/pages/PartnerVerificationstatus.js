
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, Clock, XCircle, LogOut } from "lucide-react";

export default function PartnerVerification() {
    const navigate = useNavigate();
    const location = useLocation();

    const user = (() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || {};
        } catch {
            return {};
        }
    })();

    const status = String(
        location.state?.status || user.status || "PENDING"
    ).toUpperCase();

    const isRejected = status === "REJECTED";

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <div style={styles.icon}>
                    {isRejected ? (
                        <XCircle size={42} />
                    ) : (
                        <Clock size={42} />
                    )}
                </div>

                <h1>
                    {isRejected
                        ? "Registration Rejected"
                        : "Account Pending Approval"}
                </h1>

                <p>
                    {isRejected
                        ? "Your partner registration has been rejected. Please contact the administrator for further information."
                        : "Thank you for registering with CertED Technologies. Your partner account is awaiting administrator approval."}
                </p>

                <div style={styles.status}>
                    <ShieldCheck size={18} />
                    <span>
                        Status: <strong>{status}</strong>
                    </span>
                </div>

                <p style={styles.note}>
                    Partner dashboard access will be available after your
                    account is approved.
                </p>

                <button onClick={handleLogout} style={styles.button}>
                    <LogOut size={17} />
                    Back to Login
                </button>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#eeeeee",
        fontFamily: "Arial, sans-serif"
    },
    card: {
        width: "100%",
        maxWidth: "520px",
        padding: "36px 28px",
        borderRadius: "18px",
        background: "#ffffff",
        textAlign: "center",
        boxShadow: "0 12px 40px rgba(62,15,141,0.12)"
    },
    icon: {
        width: "76px",
        height: "76px",
        margin: "0 auto 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        background: "#f0e8ff",
        color: "#0B2D6B"
    },
    status: {
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        margin: "14px 0",
        padding: "12px 18px",
        borderRadius: "8px",
        background: "#f5f0ff",
        color: "#0B2D6B"
    },
    note: {
        color: "#665e70",
        lineHeight: 1.7,
        fontSize: "14px"
    },
    button: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        marginTop: "18px",
        padding: "12px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#0B2D6B",
        color: "#ffffff",
        fontWeight: 600,
        cursor: "pointer"
    }
};
