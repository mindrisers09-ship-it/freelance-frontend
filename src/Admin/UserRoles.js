
import React, { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck,
  Search,
  Save,
  Users,
  RefreshCw,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  LayoutDashboard,
  UserRound,
  GraduationCap,
  Building2,
  BriefcaseBusiness,
  BookOpen,
  ClipboardList,
  Bell,
  CreditCard,
  Wallet,
  BarChart3,
  Settings,
  Tags,
  Handshake,
  CalendarCheck,
  UserPlus,
  UserCheck,
  Clock,
  FileText,
  Megaphone,
   Mail,
} from "lucide-react";

const API_BASE = "https://freelance.certedtechnologies.com/api";
const STORAGE_KEY = "certed_employee_permissions";

const ADMIN_MENUS = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    pages: [
      { label: "Dashboard", path: "/admin/dashboard" },
    ],
  },
  {
    title: "People",
    icon: Users,
    pages: [
      { label: "Employees", path: "/admin/employee-list" },
      { label: "Add Employee", path: "/admin/employee-register" },
      { label: "Trainers", path: "/admin/trainer-list" },
      { label: "Trainers on Working", path: "/trainer-working" },
    ],
  },
  {
    title: "Partners / Recruiters",
    icon: Building2,
    pages: [
      { label: "All Partners", path: "/admin/partner-list" },
      { label: "Partner Leads", path: "/admin/partner-leads" },
      { label: "Recruiter Requests", path: "/admin/recruiter-requests" },
    ],
  },
  {
    title: "Marketplace",
    icon: BriefcaseBusiness,
    pages: [
      { label: "Available Jobs", path: "/admin/available-jobs" },
      { label: "All Jobs", path: "/admin/all-jobs" },
      { label: "Training Opportunities", path: "/training-opportunities" },
      { label: "Job Applications", path: "/admin/job-applications" },
      { label: "Job Matches", path: "/job-matches" },
    ],
  },
  {
    title: "Requests",
    icon: ClipboardList,
    pages: [
      { label: "Partner Job Requests", path: "/partner-job-requests" },
      { label: "Interview", path: "/interview" },
      { label: "Pending Requests", path: "/admin/pending-requests" },
      { label: "Approved Requests", path: "/admin/approved-requests" },
      { label: "Selected Trainers", path: "/admin/selected-requests" },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    pages: [
      { label: "Partner Notifications", path: "/partner-notifications" },
      { label: "Job Alerts", path: "/job-alerts" },
    ],
  },
  {
    title: "Subscriptions",
    icon: CreditCard,
    pages: [
      { label: "All Subscriptions", path: "/admin/subscription-management" },
      { label: "Subscription Plans", path: "/admin/subscription-plans" },
      { label: "Subscription Products", path: "/admin/subscription-products" },
    ],
  },
  {
  title: "Reports",
  icon: BarChart3,
  pages: [
    { label: "Reports", path: "/reports" },
  ],
},
{
  title: "Settings",
  icon: Settings,
  pages: [
    {
      label: "Contact Messages",
      path: "/admin/contact-messages",
    },
  ],
},

];

const ALL_PATHS = ADMIN_MENUS.flatMap((menu) =>
  menu.pages.map((page) => page.path)
);
const PERMISSION_ALIASES = {
  "/dashboard": "/admin/dashboard",
  "/employee-list": "/admin/employee-list",
  "/employee-register": "/admin/employee-register",
  "/trainer-list": "/admin/trainer-list",
  "/partner-list": "/admin/partner-list",
  "/partner-leads": "/admin/partner-leads",
  "/all-jobs": "/admin/all-jobs",
  "/job-applications": "/admin/job-applications",
  "/pending-requests": "/admin/pending-requests",
  "/approved-requests": "/admin/approved-requests",
};

const normalizePermissionPath = (path = "") => {
  const normalized =
    String(path)
      .trim()
      .split("?")[0]
      .split("#")[0]
      .replace(/\/+/g, "/")
      .replace(/\/+$/, "")
      .toLowerCase() || "/";

  // Never allow these paths to become employee permissions.
  if (
    [
      "/admin/users-roles",
      "/admin/categories-skills",
      "/settings",
    ].includes(normalized)
  ) {
    return null;
  }

  return PERMISSION_ALIASES[normalized] || normalized;
};

const sanitizeEmployeePermissions = (permissions = []) => {
  if (!Array.isArray(permissions)) return [];

  return [
    ...new Set(
      permissions
        .map(normalizePermissionPath)
        .filter((path) => path && ALL_PATHS.includes(path))
    ),
  ];
};

function readSavedPermissions() {
  try {
    const value = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export default function UserRoles() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [permissions, setPermissions] = useState({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const [message, setMessage] = useState("");
  

  useEffect(() => {
    setPermissions(readSavedPermissions());
    loadEmployees();
  }, []);

  useEffect(() => {
  if (!message) return;

  const timer = setTimeout(() => {
    setMessage("");
  }, 3000);

  return () => clearTimeout(timer);
}, [message]);

  
async function loadEmployees() {
  setLoading(true);
  setMessage("");

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Login token not found. Please login again.");
    }

    const response = await fetch(`${API_BASE}/employees`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 401) {
      throw new Error("Authentication failed. Please login again.");
    }

    if (response.status === 403) {
      throw new Error(
        "Access forbidden. Your account does not have permission to view employees."
      );
    }

    if (!response.ok) {
      throw new Error(`Employee API failed: ${response.status}`);
    }

    const result = await response.json();

    const list = Array.isArray(result)
      ? result
      : Array.isArray(result?.data)
      ? result.data
      : Array.isArray(result?.employees)
      ? result.employees
      : [];

    setEmployees(list);

    const savedPermissions = readSavedPermissions();
    const updatedPermissions = { ...savedPermissions };

    list.forEach((employee) => {
      const email = normalizeEmail(employee.email);

      if (!email) return;

      if (Array.isArray(employee.permissions)) {
        updatedPermissions[email] = sanitizeEmployeePermissions(
          employee.permissions
        );
      } else {
        updatedPermissions[email] = sanitizeEmployeePermissions(
          savedPermissions[email] || []
        );
      }
    });

    setPermissions(updatedPermissions);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedPermissions)
    );

    setSelectedEmail((current) => {
      const currentExists = list.some(
        (employee) => normalizeEmail(employee.email) === current
      );

      if (currentExists) return current;

      return normalizeEmail(
        list.find((employee) => employee.email)?.email
      );
    });
  } catch (error) {
    console.error("Employee loading error:", error);
    setEmployees([]);
    setSelectedEmail("");
    setMessage(error.message || "Unable to load employees.");
  } finally {
    setLoading(false);
  }
}

  const filteredEmployees = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return employees;

    return employees.filter((employee) =>
      [
        employee.name,
        employee.fullName,
        employee.email,
        employee.phone,
      ].some((value) =>
        String(value || "").toLowerCase().includes(term)
      )
    );
  }, [employees, search]);

  const selectedEmployee = employees.find(
    (employee) =>
      normalizeEmail(employee.email) === selectedEmail
  );

  const selectedPaths = permissions[selectedEmail] || [];

  function hasPermission(path) {
  const target = normalizePermissionPath(path);

  if (!target) return false;

  return selectedPaths.some(
    (permission) =>
      normalizePermissionPath(permission) === target
  );
}
  function togglePage(path) {
    if (!selectedEmail) return;

    setPermissions((previous) => {
      const current = previous[selectedEmail] || [];

      const next = current.includes(path)
        ? current.filter((item) => item !== path)
        : [...current, path];

      return {
        ...previous,
        [selectedEmail]: next,
      };
    });

    setMessage("");
  }

 function toggleMenu(menu) {
  const paths = menu.pages.map((page) => page.path);
  const allSelected = paths.every(hasPermission);

  setPermissions((previous) => {
    const current = previous[selectedEmail] || [];

    const next = allSelected
      ? current.filter(
          (path) => !paths.includes(normalizePermissionPath(path))
        )
      : [...new Set([...current, ...paths])];

    return {
      ...previous,
      [selectedEmail]: sanitizeEmployeePermissions(next),
    };
  });

  setMessage("");
}

function enableAll() {
  if (!selectedEmail) return;

  setPermissions((previous) => ({
    ...previous,
    [selectedEmail]: [...ALL_PATHS],
  }));

  setMessage("");
}

  function disableAll() {
    if (!selectedEmail) return;

    setPermissions((previous) => ({
      ...previous,
      [selectedEmail]: [],
    }));

    setMessage("");
  }

  function toggleExpanded(title) {
    setExpandedMenus((previous) => ({
      ...previous,
      [title]: !previous[title],
    }));
  }

 
const savePermissions = async () => {
  try {
    setMessage("");

    if (!selectedEmployee?.id) {
      setMessage("Please select an employee.");
      return;
    }

    setSaving(true);

    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Login token not found. Please login again.");
    }

    const permissionsToSave =
      sanitizeEmployeePermissions(selectedPaths);

    const response = await fetch(
      `${API_BASE}/employees/${selectedEmployee.id}/permissions`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(permissionsToSave),
      }
    );

    if (response.status === 401) {
      throw new Error("Session expired. Please login again.");
    }

    if (response.status === 403) {
      throw new Error(
        "You do not have permission to update employee permissions."
      );
    }

    if (!response.ok) {
      const errorText = await response.text();

      throw new Error(
        errorText || `Failed to save permissions (${response.status}).`
      );
    }

    const result = await response.json();

    const savedPermissions = Array.isArray(result)
      ? result
      : Array.isArray(result?.permissions)
      ? result.permissions
      : Array.isArray(result?.data?.permissions)
      ? result.data.permissions
      : null;

    if (!savedPermissions) {
      throw new Error(
        "Unexpected server response. Please refresh and verify permissions."
      );
    }

    const cleanSavedPermissions =
      sanitizeEmployeePermissions(savedPermissions);

    const updatedPermissions = {
      ...permissions,
      [normalizeEmail(selectedEmail)]: cleanSavedPermissions,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedPermissions)
    );

    setPermissions(updatedPermissions);

    window.dispatchEvent(
      new Event("employee-permissions-updated")
    );

    setMessage("Employee permissions saved successfully.");
  } catch (error) {
    console.error("SAVE PERMISSIONS ERROR:", error);
    setMessage(error.message || "Unable to save permissions.");
  } finally {
    setSaving(false);
  }
};


  const totalEnabled = selectedPaths.length;

  return (
    <div className="user-roles-page">
      <style>{`
        .user-roles-page {
          padding: 24px;
          color: #302641;
          font-family: inherit;
        }

        .ur-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }

        .ur-title-wrap {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .ur-title-icon {
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          border-radius: 12px;
          color: #0B2D6B;
          background: #f1eafb;
        }

        .ur-header h2 {
          margin: 0 0 5px;
          font-size: 23px;
          color: #0B2D6B;
        }

        .ur-header p {
          margin: 0;
          font-size: 13px;
          color: #81778d;
        }

        .ur-layout {
          display: grid;
          grid-template-columns: 280px minmax(0, 1fr);
          gap: 20px;
          align-items: start;
        }

        .ur-panel {
          min-width: 0;
          background: #fff;
          border: 1px solid #e9e2f1;
          border-radius: 14px;
          overflow: hidden;
        }

        .ur-panel-heading {
          padding: 16px;
          font-weight: 800;
          color: #0B2D6B;
          border-bottom: 1px solid #eee8f4;
        }

        .ur-search {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 13px;
          padding: 10px;
          border: 1px solid #ded5e9;
          border-radius: 9px;
        }

        .ur-search input {
          min-width: 0;
          width: 100%;
          border: 0;
          outline: none;
          font-size: 13px;
        }

        .ur-employees {
          max-height: 600px;
          overflow-y: auto;
          padding: 0 10px 10px;
        }

        .ur-employee {
          display: block;
          width: 100%;
          padding: 12px;
          margin-bottom: 5px;
          border: 1px solid transparent;
          border-radius: 9px;
          text-align: left;
          background: #fff;
          cursor: pointer;
        }

        .ur-employee.selected {
          border-color: #d8c4f0;
          background: #f4effb;
        }

        .ur-employee strong,
        .ur-employee small {
          display: block;
          overflow-wrap: anywhere;
        }

        .ur-employee strong {
          font-size: 13px;
          color: #3c2c50;
        }

        .ur-employee small {
          margin-top: 5px;
          font-size: 11px;
          color: #81778d;
        }

        .ur-content {
          padding: 18px;
        }

        .ur-selected {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 18px;
        }

        .ur-selected h3 {
          margin: 0 0 5px;
          color: #0B2D6B;
          font-size: 18px;
        }

        .ur-selected p {
          margin: 0;
          color: #81778d;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .ur-count {
          padding: 9px 12px;
          border-radius: 8px;
          background: #f2ecfa;
          color: #0B2D6B;
          font-weight: 800;
          font-size: 12px;
        }

        .ur-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 18px;
        }

        .ur-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 10px 13px;
          border: 1px solid #ded5e9;
          border-radius: 8px;
          background: #fff;
          color: #4c3a60;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
        }

        .ur-btn.primary {
          background: #0B2D6B;
          border-color: #0B2D6B;
          color: #fff;
        }

        .ur-btn:disabled {
          opacity: .55;
          cursor: not-allowed;
        }

        .ur-menu {
          border: 1px solid #e9e2f1;
          border-radius: 10px;
          margin-bottom: 11px;
          overflow: hidden;
        }

        .ur-menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 12px 14px;
          background: #faf8fd;
          border-bottom: 1px solid #eee8f4;
        }

        .ur-menu-title {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #0B2D6B;
          font-size: 13px;
          font-weight: 800;
        }

        .ur-menu-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ur-menu-actions button {
          padding: 3px;
          border: 0;
          background: transparent;
          color: #6f42a6;
          cursor: pointer;
          font-size: 11px;
          font-weight: 800;
        }

        .ur-page {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-bottom: 1px solid #f1edf5;
          cursor: pointer;
          font-size: 13px;
        }

        .ur-page:last-child {
          border-bottom: 0;
        }

        .ur-page input {
          width: 16px;
          height: 16px;
          accent-color: #0B2D6B;
          cursor: pointer;
        }

        .ur-path {
          margin-left: auto;
          color: #91879c;
          font-size: 11px;
          overflow-wrap: anywhere;
          text-align: right;
        }

        .ur-message {
          padding: 12px 14px;
          margin-bottom: 16px;
          border-radius: 8px;
          background: #f2ecfa;
          color: #0B2D6B;
          font-size: 13px;
        }

        .ur-empty {
          padding: 25px 15px;
          text-align: center;
          color: #81778d;
          font-size: 13px;
        }

        .ur-note {
          padding: 13px;
          margin-top: 15px;
          border: 1px solid #eadfb5;
          border-radius: 9px;
          background: #fffdf3;
          color: #655625;
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .ur-layout {
            grid-template-columns: 1fr;
          }

          .ur-employees {
            max-height: 300px;
          }

          .user-roles-page {
            padding: 14px;
          }
        }
      `}</style>

      <div className="ur-header">
        <div className="ur-title-wrap">
          <div className="ur-title-icon">
            <ShieldCheck size={26} />
          </div>

          <div>
            <h2>Users & Roles</h2>
            <p>
              Assign admin menu permissions to individual employees.
            </p>
          </div>
        </div>

        <button className="ur-btn" onClick={loadEmployees}>
          <RefreshCw size={15} />
          Refresh Employees
        </button>
      </div>

      {message && <div className="ur-message">{message}</div>}

      <div className="ur-layout">
        <section className="ur-panel">
          <div className="ur-panel-heading">
            <Users
              size={17}
              style={{
                verticalAlign: "middle",
                marginRight: 8,
              }}
            />
            Employees ({employees.length})
          </div>

          <div className="ur-search">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employee..."
            />
          </div>

          {loading ? (
            <div className="ur-empty">Loading employees...</div>
          ) : filteredEmployees.length === 0 ? (
            <div className="ur-empty">
              No employees found.
            </div>
          ) : (
            <div className="ur-employees">
              {filteredEmployees.map((employee, index) => {
                const email = normalizeEmail(employee.email);

                return (
                  <button
                    type="button"
                    key={email || employee.id || index}
                    className={`ur-employee ${
                      selectedEmail === email ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedEmail(email);
                      setMessage("");
                    }}
                  >
                    <strong>
                      {employee.name ||
                        employee.fullName ||
                        "Employee"}
                    </strong>
                    <small>{email || "Email missing"}</small>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="ur-panel">
          <div className="ur-panel-heading">
            Admin Menu Access Control
          </div>

          {!selectedEmployee ? (
            <div className="ur-empty">
              Select an employee with a valid email address.
            </div>
          ) : (
            <div className="ur-content">
              <div className="ur-selected">
                <div>
                  <h3>
                    {selectedEmployee.name ||
                      selectedEmployee.fullName ||
                      "Employee"}
                  </h3>
                  <p>{selectedEmail}</p>
                </div>

                <div className="ur-count">
                  {totalEnabled} / {ALL_PATHS.length} pages enabled
                </div>
              </div>

              <div className="ur-actions">
                <button
                  type="button"
                  className="ur-btn"
                  onClick={enableAll}
                >
                  <CheckSquare size={15} />
                  Give All Access
                </button>

                <button
                  type="button"
                  className="ur-btn"
                  onClick={disableAll}
                >
                  <Square size={15} />
                  Remove All Access
                </button>

                <button
                  type="button"
                  className="ur-btn primary"
                  onClick={savePermissions}
                  disabled={saving}
                >
                  <Save size={15} />
                  {saving ? "Saving..." : "Save Permissions"}
                </button>
              </div>

              {ADMIN_MENUS.map((menu) => {
                const Icon = menu.icon;
                const enabled = menu.pages.filter((page) =>
                  hasPermission(page.path)
                ).length;

                const allEnabled = enabled === menu.pages.length;
                const expanded =
                  expandedMenus[menu.title] !== false;

                return (
                  <div className="ur-menu" key={menu.title}>
                    <div className="ur-menu-header">
                      <div className="ur-menu-title">
                        <Icon size={17} />
                        <span>{menu.title}</span>
                        <span>
                          ({enabled}/{menu.pages.length})
                        </span>
                      </div>

                      <div className="ur-menu-actions">
                        <button
                          type="button"
                          onClick={() => toggleMenu(menu)}
                        >
                          {allEnabled
                            ? "Disable All"
                            : "Enable All"}
                        </button>

                        <button
                          type="button"
                          aria-label={
                            expanded ? "Collapse menu" : "Expand menu"
                          }
                          onClick={() => toggleExpanded(menu.title)}
                        >
                          {expanded ? (
                            <ChevronUp size={17} />
                          ) : (
                            <ChevronDown size={17} />
                          )}
                        </button>
                      </div>
                    </div>

                    {expanded &&
                      menu.pages.map((page) => (
                        <label
                          className="ur-page"
                          key={page.path}
                        >
                          <input
                            type="checkbox"
                            checked={hasPermission(page.path)}
                            onChange={() => togglePage(page.path)}
                          />

                          <span>{page.label}</span>
                          <span className="ur-path">
                            {page.path}
                          </span>
                        </label>
                      ))}
                  </div>
                );
              })}

              <div className="ur-note">
                <strong>Access control note:</strong> These permissions
                are currently stored in browser localStorage for
                development/testing. To make them apply securely across
                devices and sessions, save them in the backend database
                and validate every protected route and API request.
                System Settings and Users & Roles should normally remain
                restricted to administrators.
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
