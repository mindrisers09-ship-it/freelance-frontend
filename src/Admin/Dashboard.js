
import React, { useEffect, useState } from "react";

import {
  Users,
  Building2,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  ClipboardList,
  ArrowUpRight,
  Activity,
} from "lucide-react";

import "./dashboard.css";

const API_URL = "https://freelance.certedtechnologies.com/api/admin/dashboard/summary";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalTrainers: 0,
    totalPartners: 0,
    totalEmployees: 0,
    totalJobs: 0,
    totalUsers: 0,
    totalApplications: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardSummary();
  }, []);

  
const fetchDashboardSummary = async () => {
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

    // Read response safely, even when the body is empty.
    const responseText = await response.text();

    let result = {};

    if (responseText.trim()) {
      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Invalid API response:", responseText);
      }
    }

    console.log("Dashboard API Status:", response.status);
    console.log("Dashboard API Response:", result);

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Session expired. Please login again.");
      }

      if (response.status === 403) {
        throw new Error(
          "Access denied (403). Your account may not have ADMIN permissions."
        );
      }

      throw new Error(
        result.message || `Unable to load dashboard. Status: ${response.status}`
      );
    }

    setSummary(result);

  } catch (err) {
    console.error("Dashboard API Error:", err);
    setError(err.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
};


  const overviewCards = [
    {
      title: "Trainers",
      count: summary.totalTrainers,
      description: "Manage registered trainers and their profiles.",
      icon: GraduationCap,
      color: "purple",
    },
    {
      title: "Partners",
      count: summary.totalPartners,
      description: "Manage corporate partners and organizations.",
      icon: Building2,
      color: "blue",
    },
    {
      title: "Employees",
      count: summary.totalEmployees,
      description: "View and manage registered employees.",
      icon: UserRound,
      color: "green",
    },
    {
      title: "Jobs",
      count: summary.totalJobs,
      description: "Monitor job postings and requirements.",
      icon: BriefcaseBusiness,
      color: "orange",
    },
    {
      title: "Users",
      count: summary.totalUsers,
      description: "Manage platform user accounts.",
      icon: Users,
      color: "pink",
    },
    {
      title: "Applications",
      count: summary.totalApplications,
      description: "Review applications submitted on the platform.",
      icon: ClipboardList,
      color: "teal",
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">SUPER ADMIN PANEL</span>
          <h1>Welcome Admin 👋</h1>
          <p>
            Here's an overview of your CertED platform.
            Manage your users, trainers, partners and jobs from here.
          </p>
        </div>

        <div className="welcome-icon">
          <Activity size={34} />
        </div>
      </div>

      {/* Overview Heading */}
      <div className="dashboard-section-heading">
        <div>
          <h2>Platform Overview</h2>
          <p>Live statistics from your CertED database.</p>
        </div>
      </div>

      {/* API Error */}
      {error && (
        <div className="dashboard-error">
          {error}
          <button onClick={fetchDashboardSummary}>
            Try Again
          </button>
        </div>
      )}

      {/* Management Cards */}
      <div className="dashboard-overview-grid">
        {overviewCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div className="overview-card" key={index}>
              <div className={`overview-icon ${card.color}`}>
                <Icon size={25} />
              </div>

              <div className="overview-card-content">
                <h3>{card.title}</h3>

                <h2 className="overview-card-count">
                  {loading ? "..." : card.count ?? 0}
                </h2>

                <p>{card.description}</p>
              </div>

              <div className="overview-card-footer">
                <span>Management section</span>
                <ArrowUpRight size={18} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Information */}
      <div className="dashboard-bottom-panel">
        <div className="bottom-panel-icon">
          <Activity size={23} />
        </div>

        <div>
          <h3>Platform Management</h3>
          <p>
            Dashboard statistics are fetched directly from your
            CertED backend and database.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
