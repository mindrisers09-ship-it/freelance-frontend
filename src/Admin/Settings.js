
import React, { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  UserRound,
  Bell,
  ShieldCheck,
  Save,
} from "lucide-react";

export default function Settings() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "ADMIN",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    requests: true,
    payments: false,
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      setUser({
        name: savedUser.name || savedUser.fullName || "",
        email: savedUser.email || "",
        role: savedUser.role || "ADMIN",
      });

      const savedPreferences = JSON.parse(
        localStorage.getItem("certed_settings") || "{}"
      );

      if (savedPreferences.notifications) {
        setNotifications((previous) => ({
          ...previous,
          ...savedPreferences.notifications,
        }));
      }
    } catch (error) {
      console.error("Unable to load settings:", error);
    }
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem(
        "certed_settings",
        JSON.stringify({ notifications })
      );

      setMessage("Preferences saved successfully.");
    } catch (error) {
      setMessage("Unable to save preferences.");
    }
  };

  const styles = {
    page: {
      padding: "28px",
      background: "#F8F6FB",
      minHeight: "100vh",
      color: "#2B0C61",
      fontFamily: "Inter, Arial, sans-serif",
    },
    heading: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "8px",
    },
    iconBox: {
      background: "#EDE5F8",
      color: "#0B2D6B",
      padding: "12px",
      borderRadius: "12px",
      display: "flex",
    },
    subtitle: {
      color: "#716984",
      marginBottom: "26px",
      fontSize: "14px",
    },
    card: {
      background: "#FFFFFF",
      border: "1px solid #E7DEF3",
      borderRadius: "14px",
      padding: "24px",
      marginBottom: "20px",
      boxShadow: "0 4px 18px rgba(62,15,141,0.04)",
    },
    cardTitle: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginTop: 0,
      marginBottom: "20px",
      fontSize: "17px",
    },
    label: {
      display: "block",
      fontSize: "13px",
      fontWeight: 600,
      marginBottom: "8px",
    },
    input: {
      width: "100%",
      padding: "12px",
      border: "1px solid #E7DEF3",
      borderRadius: "8px",
      background: "#F8F6FB",
      color: "#716984",
      boxSizing: "border-box",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "18px",
      marginBottom: "18px",
    },
    preference: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
      padding: "14px 0",
      borderBottom: "1px solid #F0EAF6",
    },
    button: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "#0B2D6B",
      color: "#FFFFFF",
      border: "none",
      borderRadius: "9px",
      padding: "12px 20px",
      fontWeight: 700,
      cursor: "pointer",
    },
    message: {
      marginTop: "14px",
      color: "#0B2D6B",
      fontSize: "14px",
    },
  };

  const togglePreference = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
    setMessage("");
  };

  return (
    <div style={styles.page}>
      <div style={styles.heading}>
        <div style={styles.iconBox}>
          <SettingsIcon size={25} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: "26px" }}>
            System Settings
          </h1>
          <p style={{ margin: "5px 0 0", color: "#716984" }}>
            Manage your CertED administrator preferences.
          </p>
        </div>
      </div>

      <p style={styles.subtitle}>
        Settings / General
      </p>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>
          <UserRound size={20} />
          Administrator Profile
        </h2>

        <div style={styles.row}>
          <div>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              value={user.name}
              readOnly
            />
          </div>

          <div>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              value={user.email}
              readOnly
            />
          </div>

          <div>
            <label style={styles.label}>Account Role</label>
            <input
              style={styles.input}
              value={user.role}
              readOnly
            />
          </div>
        </div>

        <p style={{ color: "#716984", fontSize: "12px", margin: 0 }}>
          Profile information is read from the currently logged-in
          user stored in your browser.
        </p>
      </section>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>
          <Bell size={20} />
          Notification Preferences
        </h2>

        {[
          {
            key: "email",
            title: "Email Notifications",
            description: "Enable email-related notification preferences.",
          },
          {
            key: "requests",
            title: "Request Updates",
            description: "Receive preference settings for request updates.",
          },
          {
            key: "payments",
            title: "Payment Updates",
            description: "Receive preference settings for payment updates.",
          },
        ].map((item) => (
          <div style={styles.preference} key={item.key}>
            <div>
              <strong style={{ fontSize: "14px" }}>
                {item.title}
              </strong>
              <p
                style={{
                  margin: "5px 0 0",
                  fontSize: "12px",
                  color: "#716984",
                }}
              >
                {item.description}
              </p>
            </div>

            <input
              type="checkbox"
              checked={notifications[item.key]}
              onChange={() => togglePreference(item.key)}
              aria-label={item.title}
            />
          </div>
        ))}
      </section>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>
          <ShieldCheck size={20} />
          Security
        </h2>
        <p style={{ color: "#716984", fontSize: "14px" }}>
          Password changes and account security management require
          corresponding backend APIs. They are not implemented by
          this starter page.
        </p>
      </section>

      <button style={styles.button} onClick={handleSave}>
        <Save size={17} />
        Save Preferences
      </button>

      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}
