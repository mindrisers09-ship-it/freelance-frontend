
import React, { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  MapPin,
  Hash,
  Clock,
  FileText,
  RefreshCw,
  AlertCircle
} from "lucide-react";

const API_URL = "https://freelance.certedtechnologies.com/api/employees/my-profile";

function EmployeeProfile() {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProfile = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Your login session was not found. Please login again.");
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error("Your session is not authorized. Please login again.");
      }

      if (response.status === 404) {
        throw new Error(
          "Employee profile not found. Please check your login email and backend authentication."
        );
      }

      if (!response.ok) {
        throw new Error("Unable to load your employee profile.");
      }

      const data = await response.json();
      setEmployee(data);

    } catch (err) {
      console.error("Employee profile error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const fields = [
    {
      label: "Employee Code",
      value: employee?.empCode,
      icon: Hash
    },
    {
      label: "Full Name",
      value: employee?.name,
      icon: UserRound
    },
    {
      label: "Email Address",
      value: employee?.email,
      icon: Mail
    },
    {
      label: "Phone Number",
      value: employee?.phone,
      icon: Phone
    },
    {
      label: "Designation",
      value: employee?.designation,
      icon: BriefcaseBusiness
    },
    {
      label: "Department ID",
      value: employee?.departmentId,
      icon: Building2
    },
    {
      label: "Experience",
      value: employee?.experience,
      icon: Clock
    },
    {
      label: "Joining Date",
      value: employee?.joiningDate,
      icon: CalendarDays
    },
    {
      label: "Location",
      value: employee?.location,
      icon: MapPin
    },
    {
      label: "Remark",
      value: employee?.remark,
      icon: FileText
    }
  ];

  if (loading) {
    return (
      <div className="employee-profile-message">
        <RefreshCw className="employee-profile-spin" size={25} />
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="employee-profile-message employee-profile-error">
        <AlertCircle size={28} />
        <h3>Unable to load profile</h3>
        <p>{error}</p>
        <button onClick={loadProfile}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="employee-profile-page">
      <style>{`
        .employee-profile-page {
          padding: 28px;
          color: #2B0C61;
          min-height: 100%;
          background: #EEEEEE;
        }

        .employee-profile-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .employee-profile-header h2 {
          margin: 0;
          font-size: 25px;
          font-weight: 800;
          color: #0B2D6B;
        }

        .employee-profile-header p {
          margin: 7px 0 0;
          color: #716984;
          font-size: 13px;
        }

        .employee-profile-refresh {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 15px;
          border: 1px solid #E7DEF3;
          border-radius: 9px;
          background: white;
          color: #0B2D6B;
          font-weight: 700;
          cursor: pointer;
        }

        .employee-profile-card {
          background: white;
          border: 1px solid #E7DEF3;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(62, 15, 141, 0.05);
        }

        .employee-profile-banner {
          padding: 25px;
          display: flex;
          align-items: center;
          gap: 17px;
          background: linear-gradient(120deg, #0B2D6B, #1E63E9);
          color: white;
        }

        .employee-profile-avatar {
          width: 65px;
          height: 65px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255,255,255,0.18);
          border: 2px solid rgba(255,255,255,0.5);
          font-size: 26px;
          font-weight: 800;
        }

        .employee-profile-banner h3 {
          margin: 0 0 6px;
          font-size: 19px;
        }

        .employee-profile-banner p {
          margin: 0;
          font-size: 12px;
          opacity: 0.9;
        }

        .employee-profile-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          padding: 25px;
        }

        .employee-profile-field {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          min-width: 0;
          padding: 15px;
          border: 1px solid #eee8f5;
          border-radius: 11px;
          background: #fff;
        }

        .employee-profile-field-icon {
          width: 37px;
          height: 37px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: #f3edf9;
          color: #0B2D6B;
        }

        .employee-profile-field label {
          display: block;
          margin-bottom: 6px;
          color: #8b8492;
          font-size: 11px;
          font-weight: 700;
        }

        .employee-profile-field strong {
          display: block;
          color: #2B0C61;
          font-size: 13px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .employee-profile-message {
          min-height: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 25px;
          text-align: center;
          color: #0B2D6B;
        }

        .employee-profile-message p {
          color: #716984;
          font-size: 13px;
        }

        .employee-profile-error button {
          padding: 10px 18px;
          border: none;
          border-radius: 8px;
          background: #0B2D6B;
          color: white;
          cursor: pointer;
        }

        .employee-profile-spin {
          animation: employeeProfileSpin 1s linear infinite;
        }

        @keyframes employeeProfileSpin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 650px) {
          .employee-profile-page {
            padding: 16px;
          }

          .employee-profile-details {
            grid-template-columns: 1fr;
            padding: 15px;
          }

          .employee-profile-header h2 {
            font-size: 21px;
          }

          .employee-profile-banner {
            padding: 18px;
          }
        }
      `}</style>

      <div className="employee-profile-header">
        <div>
          <h2>My Profile</h2>
          <p>View your employee information and employment details.</p>
        </div>

        <button
          className="employee-profile-refresh"
          onClick={loadProfile}
          type="button"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <div className="employee-profile-card">
        <div className="employee-profile-banner">
          <div className="employee-profile-avatar">
            {String(employee?.name || "E").charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{employee?.name || "Employee"}</h3>
            <p>{employee?.designation || "Employee"}</p>
            <p>{employee?.empCode || "Employee Code Not Available"}</p>
          </div>
        </div>

        <div className="employee-profile-details">
          {fields.map(({ label, value, icon: Icon }) => (
            <div className="employee-profile-field" key={label}>
              <div className="employee-profile-field-icon">
                <Icon size={18} />
              </div>

              <div>
                <label>{label}</label>
                <strong>
                  {value !== null && value !== undefined && value !== ""
                    ? value
                    : "Not provided"}
                </strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EmployeeProfile;
