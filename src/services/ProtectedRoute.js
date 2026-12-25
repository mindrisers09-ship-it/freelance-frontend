
import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

const API_BASE = "https://freelance.certedtechnologies.com/api";

function ProtectedRoute({
    children,
    allowedRoles,
    requireApprovedPartner = false
}) {
    const location = useLocation();

    const [checking, setChecking] = useState(true);
    const [user, setUser] = useState(null);
    const [validSession, setValidSession] = useState(false);

    useEffect(() => {
        let active = true;

        const validateSession = async () => {
            // Login.jsx stores authentication in localStorage.
            const token = localStorage.getItem("token");

            if (!token) {
                if (active) {
                    setUser(null);
                    setValidSession(false);
                    setChecking(false);
                }
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/auth/me`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("Session is invalid or expired");
                }

                const responseData = await response.json();

                // Support either a direct user response or { user: {...} }.
                const currentUser = responseData.user || responseData;

                const role = String(
                    currentUser.role ||
                    currentUser.userRole ||
                    currentUser.roles?.[0] ||
                    ""
                )
                    .replace(/^ROLE_/, "")
                    .trim()
                    .toUpperCase();

                if (!role) {
                    throw new Error("User role is missing from /auth/me");
                }

                const verifiedUser = {
                    ...currentUser,
                    role
                };

                // Keep the backend-verified user in the same storage.
                localStorage.setItem(
                    "user",
                    JSON.stringify(verifiedUser)
                );

                if (active) {
                    setUser(verifiedUser);
                    setValidSession(true);
                }
            } catch (error) {
                console.error("ProtectedRoute session validation failed:", error);

                localStorage.removeItem("token");
                localStorage.removeItem("user");

                sessionStorage.removeItem("token");
                sessionStorage.removeItem("user");

                window.dispatchEvent(new Event("authChanged"));

                if (active) {
                    setUser(null);
                    setValidSession(false);
                }
            } finally {
                if (active) {
                    setChecking(false);
                }
            }
        };

        validateSession();

        return () => {
            active = false;
        };
    }, []);

    if (checking) {
        return (
            <div style={{ padding: "30px", textAlign: "center" }}>
                Verifying session...
            </div>
        );
    }

    if (!validSession || !user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    const role = String(user.role || "")
        .trim()
        .toUpperCase()
        .replace(/^ROLE_/, "");

    if (
        allowedRoles &&
        !allowedRoles.some(
            allowed =>
                String(allowed)
                    .trim()
                    .toUpperCase()
                    .replace(/^ROLE_/, "") === role
        )
    ) {
        console.error("Role access denied:", {
            actualRole: role,
            allowedRoles
        });

        return <Navigate to="/unauthorized" replace />;
    }

    const status = String(user.status || "")
        .trim()
        .toUpperCase();

    if (
        role === "PARTNER" &&
        requireApprovedPartner &&
        status !== "APPROVED"
    ) {
        return (
            <Navigate
                to="/partner-verification"
                state={{ status: status || "PENDING" }}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;
