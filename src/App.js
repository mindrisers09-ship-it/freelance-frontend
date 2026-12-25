import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useNavigate,
    useLocation
} from "react-router-dom";
import { useState } from "react";

import { useEffect } from "react";
// ==========================================
// PUBLIC
// ==========================================
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import ResetPassword from "./pages/ResetPassword";
import Home from "./pages/Home";
import PartnerRegister from "./pages/PartnerRegister";
import TrainerRegister from "./pages/TrainerRegister";
import Login from "./pages/Login";
import JobS from "./pages/JobS";
import Freelance from "./pages/Freelance";
import FreelancePro from "./pages/FreelancePro";
import Trainers from "./pages/Trainers";
import Faculties from "./pages/Faculties";
import HomeTutors from "./pages/HomeTutors";
import Freelancers from "./pages/Freelance";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import PartnerNetwork from "./pages/PartnerNetwork";
import Reports from "./Admin/Reports";
import Settings from "./Admin/Settings";
// ======================================
// ====

// import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
// import Contact from "./pages/Contact";
// SECURITY


// ==========================================
import ProtectedRoute from "./services/ProtectedRoute";

// ==========================================
// ADMIN
// ==========================================
import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./Admin/Dashboard";
import ContactMessages from "./Admin/ContactMessages";
import ForgotPassword from "./pages/ForgotPassword";
import TrainerList from "./Admin/TrainerDetails";
import PartnerLeads from "./Admin/PartnerLeads";
import EmployeeRegister from "./Admin/EmployeeRegister";
import EmployeeList from "./Admin/EmployeeList";
import PartnerList from "./Admin/PartnerList";
import RecuirmentRequests from "./Admin/RecruitmentRequests";
import AllJob from "./Admin/AllJob";
import JobApplications from "./Admin/Job/JobApplication";
import SubscriptionProducts from "./Admin/Subscription/SubscriptionProducts";
import SubscriptionPlans from "./Admin/Subscription/SubscriptionPlans";
import SubscriptionManagement from "./Admin/Subscription/SubscriptionManagement";
import AdminInvitations from "./pages/AdminInvitations";
import MySubscription from "./Admin/Partner/MySubscription";
import UserRoles from "./Admin/UserRoles";
import SkillCategories from "./Admin/SkillCategories";
import Interview from "./pages/Interview";
import RequestList from "./pages/RequestList";
import AdminJobMatches from "./Admin/AdminJobMatches";
import TrainingOpportunities from "./Admin/TrainingOpportunities";
import AdminPartnerNotifications from "./Admin/PartnerNotifications";
import AdminJobAlerts from "./Admin/AdminJobAlerts";
import TrainerWorking from "./pages/TrainerWorking";
import AuditHistory from "./Admin/AuditHistory";
import EditTrainer from "./Admin/EditTrainer";
// import Settings from "./pages/admin/Settings";


// ==========================================
// PARTNER
// ==========================================
import PartnerLayout from "./Admin/Partner/PartnerLayout";
import PartnerDashboard from "./Admin/Partner/PartnerDashboard";
import PartnerProfile from "./Admin/Partner/PartnerProfile";
import PartnerVerification from "./Admin/Partner/PartnerVerification";
import CreateJob from "./Admin/Partner/CreateJob";
import Jobs from "./Admin/Partner/Myjobs";
import ApplicationJob from "./Admin/Partner/ApplicationJob";
import JobMatches from "./Admin/Partner/JobMatches";
import SearchTrainers from "./Admin/Partner/SearchTrainers";
import TrainerRequests from "./Admin/Partner/TrainerRequests";
import TrainingProjects from "./Admin/Partner/TrainingProjects";
import TrainingRequests from "./Admin/Partner/TrainingRequests";
import TrainingSchedule from "./Admin/Partner/TrainingsSchedule";
import PartnerPayments from "./Admin/Partner/PartnerPayments";
import PaymentHistory from "./Admin/Partner/PaymentHistory";
import PartnerNotifications from "./Admin/Partner/PartnerNotifications";
import JobAlerts from "./Admin/Partner/JobAlerts";
import PartnerHeader from "./component/PartnerHeader";
import PartnerFooter from "./component/PartnerFooter";
import SubscriptionPurchase from "./Admin/Partner/SubscriptionPurchases";
import SubscriptionPlan from "./Admin/Partner/SubscriptionPlans";
import SubscriptionCheckout from "./Admin/Subscription/SubscriptionCheckout";
import CompanyDetailspage from "./Admin/CompanyDetailspage";
import SubscriptionDetails from "./Admin/SubscriptionDetails";
import PartnerEdit from "./Admin/PartnerEdit";
// import HiredTrainers from "./Admin/Partner/HiredTrainers";

// Partner — freelancing
import FreelanceProjectPost from "./Admin/Freelance/FreelanceProjectPost";
import FreelanceProjects from "./Admin/Freelance/FreelanceProject";
// import PartnerNotifications from "./Admin/Partner/PartnerNotifications";

// ==========================================
// TRAINER
// ==========================================
import TrainerDashboard from "./Admin/Trainer/TrainerDashboard";
import AvailableJobs from "./Admin/Trainer/AvailableJobs";
import MyApplication from "./Admin/Trainer/MyApplications";
import TrainerProfile from "./Admin/Trainer/TrainerProfile";
import TrainerNotifications from "./pages/TrainerNotifications";
import TrainerInterviews from "./Admin/Trainer/TrainerInterviews";
import TrainerApplicationDetails from "./Admin/Trainer/TrainerApplicationDetails";
// ==========================================
// EMPLOYEE
// ==========================================
import EmployeeLayout from "./Admin/Employee/EmployeeLayout";
import EmployeeDashboard from "./Admin/Employee/EmployeeDashboard";
import EmployeeProfile from "./Admin/Employee/EmployeeProfile";

const ADMIN_ONLY_PATHS = [
  "/admin/users-roles",
  "/admin/categories-skills",
  "/settings",
];

const normalizePermissionPath = (path = "") => {
  let normalized = String(path)
    .trim()
    .split("?")[0]
    .split("#")[0]
    .replace(/\/+/g, "/")
    .replace(/\/+$/, "")
    .toLowerCase() || "/";

  const aliases = {
    "/dashboard": "/admin/dashboard",
    "/trainer-list": "/admin/trainer-list",
    "/partner-list": "/admin/partner-list",
    "/partner-leads": "/admin/partner-leads",
    "/employee-list": "/admin/employee-list",
    "/employee-register": "/admin/employee-register",
    "/all-jobs": "/admin/all-jobs",
    "/job-applications": "/admin/job-applications",
    "/pending-requests": "/admin/pending-requests",
    "/approved-requests": "/admin/approved-requests",
  };

  normalized = aliases[normalized] || normalized;

  // Keep the three restricted pages separate.
  if (ADMIN_ONLY_PATHS.includes(normalized)) {
    return normalized;
  }

  return normalized.startsWith("/admin/")
    ? normalized.replace(/^\/admin/, "")
    : normalized;
};

const hasEmployeePagePermission = (permissions = [], path = "") => {
  if (!Array.isArray(permissions)) return false;

  const requestedPath = String(path)
    .trim()
    .split("?")[0]
    .split("#")[0]
    .replace(/\/+/g, "/")
    .replace(/\/+$/, "")
    .toLowerCase() || "/";

  if (ADMIN_ONLY_PATHS.includes(requestedPath)) {
    return false;
  }

  const target = normalizePermissionPath(path);

  return permissions.some(
    (permission) =>
      normalizePermissionPath(permission) === target
  );
};
// ==========================================
// PAGE WRAPPERS  (one place to change a layout)
// ==========================================
const PublicPage = ({ children }) => (
    <>
        <Navbar />
        {children}
        <Footer />
    </>
);


// ==========================================
// PAGE WRAPPERS WITH ROLE PROTECTION
// ==========================================

const AdminPage = ({ children }) => (
    <ProtectedRoute allowedRoles={["ADMIN", "EMPLOYEE"]}>
        <AdminOrEmployeePage>{children}</AdminOrEmployeePage>
    </ProtectedRoute>
);

const AdminOnlyPage = ({ children }) => (
  <ProtectedRoute allowedRoles={["ADMIN"]}>
    <AdminLayout>{children}</AdminLayout>
  </ProtectedRoute>
);



const AdminOrEmployeePage = ({ children }) => {
  const location = useLocation();

  const [access, setAccess] = useState({
    loading: true,
    allowed: false,
    role: "",
  });

  const ADMIN_ONLY_PATHS = [
    "/admin/users-roles",
    "/admin/categories-skills",
    "/settings",
  ];

  const normalizePath = (path = "") => {
    let normalized =
      String(path)
        .trim()
        .split("?")[0]
        .split("#")[0]
        .replace(/\/+/g, "/")
        .replace(/\/+$/, "")
        .toLowerCase() || "/";

    const aliases = {
      "/dashboard": "/admin/dashboard",
      "/trainer-list": "/admin/trainer-list",
      "/partner-list": "/admin/partner-list",
      "/partner-leads": "/admin/partner-leads",
      "/employee-list": "/admin/employee-list",
      "/employee-register": "/admin/employee-register",
      "/all-jobs": "/admin/all-jobs",
      "/job-applications": "/admin/job-applications",
      "/pending-requests": "/admin/pending-requests",
      "/approved-requests": "/admin/approved-requests",
    };

    return aliases[normalized] || normalized;
  };

  const normalizePermission = (path = "") => {
    const normalized = normalizePath(path);

    // Keep restricted pages separate from employee permissions.
    if (ADMIN_ONLY_PATHS.includes(normalized)) {
      return normalized;
    }

    return normalized.startsWith("/admin/")
      ? normalized.replace(/^\/admin/, "")
      : normalized;
  };

  useEffect(() => {
    let cancelled = false;

    const checkAccess = async () => {
      try {
        const user = JSON.parse(
          localStorage.getItem("user") || "{}"
        );

        const role = String(user?.role || "")
          .replace(/^ROLE_/, "")
          .trim()
          .toUpperCase();

        if (role === "ADMIN") {
          if (!cancelled) {
            setAccess({
              loading: false,
              allowed: true,
              role: "ADMIN",
            });
          }
          return;
        }

        if (role !== "EMPLOYEE") {
          if (!cancelled) {
            setAccess({
              loading: false,
              allowed: false,
              role,
            });
          }
          return;
        }

        const currentPath = normalizePath(location.pathname);

        // These pages are never available to employees.
        if (ADMIN_ONLY_PATHS.includes(currentPath)) {
          if (!cancelled) {
            setAccess({
              loading: false,
              allowed: false,
              role: "EMPLOYEE",
            });
          }
          return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Login token not found.");
        }

        const response = await fetch(
          "https://freelance.certedtechnologies.com/api/employees/my-profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            `Unable to verify permissions: ${response.status}`
          );
        }

        const employee = await response.json();

        const permissions = Array.isArray(employee?.permissions)
          ? employee.permissions
          : [];

        const requestedPermission =
          normalizePermission(currentPath);

        const allowed = permissions.some(
          (permission) =>
            normalizePermission(permission) ===
            requestedPermission
        );

        console.log("EMPLOYEE ACCESS DEBUG:", {
          currentPath,
          requestedPermission,
          permissions,
          allowed,
        });

        if (!cancelled) {
          setAccess({
            loading: false,
            allowed,
            role: "EMPLOYEE",
          });
        }
      } catch (error) {
        console.error("Page permission check failed:", error);

        if (!cancelled) {
          setAccess({
            loading: false,
            allowed: false,
            role: "EMPLOYEE",
          });
        }
      }
    };

    setAccess({
      loading: true,
      allowed: false,
      role: "",
    });

    checkAccess();

    return () => {
      cancelled = true;
    };
  }, [location.pathname]);

  if (access.loading) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        Checking page access...
      </div>
    );
  }

  if (!access.allowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return access.role === "ADMIN" ? (
    <AdminLayout>{children}</AdminLayout>
  ) : (
    <EmployeeLayout>{children}</EmployeeLayout>
  );
};



const PartnerPage = ({ children }) => (
    <ProtectedRoute allowedRoles={["PARTNER", "RECRUITER"]}>
        <PartnerLayout>{children}</PartnerLayout>
    </ProtectedRoute>
);

const EmployeePage = ({ children }) => (
  <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
    <EmployeeLayout>{children}</EmployeeLayout>
  </ProtectedRoute>
);

// Trainer pages use the public Navbar/Footer instead of a sidebar.
const TrainerPage = ({
    children,
    footer = true,
    allowedRoles = ["TRAINER"]
}) => (
    <ProtectedRoute allowedRoles={allowedRoles}>
        <Navbar />
        {children}
        {footer && <Footer />}
    </ProtectedRoute>
);



// ==========================================
// OLD URL  ->  NEW URL
// Keeps bookmarks, login redirects and sidebar links working
// while you update them to the new paths.
// ==========================================
const legacyRedirects = [
    // admin
    ["/dashboard", "/admin/dashboard"],
    ["/trainer-list", "/admin/trainer-list"],
    ["/partner-list", "/admin/partner-list"],
    ["/partner-leads", "/admin/partner-leads"],
    ["/employee-list", "/admin/employee-list"],
    ["/employee-register", "/admin/employee-register"],
    ["/All-Jobs", "/admin/all-jobs"],
    ["/job-applications", "/admin/job-applications"],
    // trainer
    ["/trainer-dashboard", "/trainer/dashboard"],
    ["/trainer/my-application", "/trainer/my-applications"],
    // partner
    ["/partner-dashboard", "/partner/dashboard"],
    // employee
    ["/employee-dashboard", "/employee/dashboard"],
];
// ==========================================
// GLOBAL SESSION TIMEOUT — 10 MINUTES
// ==========================================

const INACTIVITY_LIMIT = 10 * 60 * 1000; // 30 seconds for testing


function SessionTimeout({ children }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [sessionReady] = useState(() => {
        const sessionMarker = "certed_session_active";

        // A missing marker means this is a fresh browser-tab session.
        if (sessionStorage.getItem(sessionMarker) !== "true") {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            sessionStorage.setItem(sessionMarker, "true");
        }

        return true;
    });

    useEffect(() => {
        let timeout;

        const logout = () => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            sessionStorage.removeItem("certed_session_active");
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");

            window.dispatchEvent(new Event("authChanged"));

            navigate("/login", {
                replace: true,
                state: {
                    message: "You have been logged out due to inactivity."
                }
            });
        };

        const resetTimer = () => {
            clearTimeout(timeout);

            if (!localStorage.getItem("token")) {
                return;
            }

            timeout = setTimeout(logout, INACTIVITY_LIMIT);
        };

        const activityEvents = [
            "mousedown",
            "mousemove",
            "keydown",
            "scroll",
            "touchstart",
            "click"
        ];

        resetTimer();

        activityEvents.forEach((event) => {
            window.addEventListener(event, resetTimer);
        });

        return () => {
            clearTimeout(timeout);

            activityEvents.forEach((event) => {
                window.removeEventListener(event, resetTimer);
            });
        };
    }, [navigate, location.pathname]);

    if (!sessionReady) {
        return null;
    }

    return children;
}


const TrainerNotificationsAccess = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const role = String(user?.role || "")
        .replace(/^ROLE_/, "")
        .trim()
        .toUpperCase();

    if (role === "ADMIN") {
        return <AdminLayout>{children}</AdminLayout>;
    }

    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    );
};


function App() {
    return (
        <BrowserRouter>
            <SessionTimeout>
                <Routes>

                {/* ================= PUBLIC ================= */}
                <Route path="/" element={<PublicPage><Home /></PublicPage>} />
                <Route path="/trainer-register" element={<PublicPage><TrainerRegister /></PublicPage>} />
                <Route path="/partner-register" element={<PublicPage><PartnerRegister /></PublicPage>} />
                <Route path="/login" element={<PublicPage><Login /></PublicPage>} />
                <Route path="/jobs" element={<PublicPage><JobS /></PublicPage>} />
                <Route path="/freelance" element={<PublicPage><Freelance /></PublicPage>} />
                <Route path="/freelance-Users" element={<PublicPage><FreelancePro /></PublicPage>} />
                <Route path="/trainers" element={<PublicPage><Trainers /></PublicPage>} />
                <Route path="/faculties" element={<PublicPage><Faculties /></PublicPage>} />
                <Route path="/home-tutors" element={<PublicPage><HomeTutors /></PublicPage>} />
                <Route path="/freelancers" element={<PublicPage><Freelancers /></PublicPage>} />
                <Route path="/about" element={<PublicPage><About /></PublicPage>} />

<Route
    path="/contact"
    element={<PublicPage><Contact /></PublicPage>}
/>

<Route
    path="/unauthorized"
    element={<div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Unauthorized Access</h2>
        <p>You do not have permission to access this page.</p>
    </div>}
/>

<Route path="/reset-password" element={<ResetPassword />} />

<Route
    path="/privacy-policy"
    element={<PublicPage><PrivacyPolicy /></PublicPage>}
/>

<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

<Route
    path="/terms"
    element={<PublicPage><Terms /></PublicPage>}
/>

<Route
    path="/partner-network"
    element={<PublicPage><PartnerNetwork /></PublicPage>}
/>

                {/* ================= ADMIN  (/admin/...) ================= */}
                <Route path="/admin/dashboard" element={<AdminPage><Dashboard /></AdminPage>} />
                <Route path="/admin/trainer-list" element={<AdminPage><TrainerList /></AdminPage>} />
                <Route
    path="/trainer/edit/:id"
    element={
        <AdminPage>
            <EditTrainer />
        </AdminPage>
    }
/>
                <Route path="/admin/partner-list" element={<AdminPage><PartnerList /></AdminPage>} />
                <Route path="/admin/partner-leads" element={<AdminPage><PartnerLeads /></AdminPage>} />
                <Route path="/admin/recruiter-requests" element={<AdminPage><RecuirmentRequests /></AdminPage>} />
                <Route path="/admin/employee-list" element={<AdminPage><EmployeeList /></AdminPage>} />
                <Route path="/admin/employee-register" element={<AdminPage><EmployeeRegister /></AdminPage>} />
                <Route
    path="/employee-profile"
    element={
        <EmployeePage>
            <EmployeeProfile />
        </EmployeePage>
    }
/>
<Route
    path="/partners/edit/:id"
    element={
        <AdminPage>
            <PartnerEdit />
        </AdminPage>
    }
/>
                <Route path="/admin/all-jobs" element={<AdminPage><AllJob /></AdminPage>} />
                <Route
    path="/admin/available-jobs"
    element={
        <AdminPage>
            <AvailableJobs mode="admin" />
        </AdminPage>
    }
/>
                <Route path="/settings" element={<AdminOnlyPage><Settings /></AdminOnlyPage>} />
                <Route
  path="/trainer-working"
  element={<AdminPage><TrainerWorking /></AdminPage>}
/>
                <Route
                    path="/job-alerts"
                    element={
                        <AdminPage>
                            <AdminJobAlerts />
                        </AdminPage>
                    }
                />
                <Route
                    path="/partner-notifications"
                    element={
                        <AdminPage>
                            <AdminPartnerNotifications />
                        </AdminPage>
                    }
                />
                <Route
                    path="/reports"
                    element={
                        <AdminPage>
                            <Reports />
                        </AdminPage>
                    }
                />
                <Route path="/admin/job-applications" element={<AdminPage><JobApplications /></AdminPage>} />
                <Route
                    path="/admin/company-details/:partnerId"
                    element={
                        <AdminPage>
                            <CompanyDetailspage />
                        </AdminPage>
                    }
                />
                <Route
    path="/training-opportunities"
    element={
        <AdminPage>
            <TrainingOpportunities />
        </AdminPage>
    }
/>
                <Route
                    path="/admin/job-matches"
                    element={
                        <AdminPage>
                            <AdminJobMatches />
                        </AdminPage>
                    }
                />
                <Route
                    path="/admin/subscription-details/:partnerId"
                    element={
                        <AdminPage>
                            <SubscriptionDetails />
                        </AdminPage>
                    }
                />
               <Route
    path="/partner-job-requests"
    element={
        <AdminPage>
            <AdminInvitations />
        </AdminPage>
    }
/>

                <Route
  path="/partner/my-subscription"
  element={
    <PartnerPage>
      <MySubscription />
    </PartnerPage>
  }
/>
                <Route
                    path="/admin/categories-skills"
                    element={
                       <AdminOnlyPage>
                            <SkillCategories />
                       </AdminOnlyPage>
                    }
                />

                <Route
                    path="/admin/users-roles"
                    element={
                       <AdminOnlyPage> <UserRoles /></AdminOnlyPage>
                           
                        
                    }
                />

                <Route
    path="/admin/audit-history"
    element={
        <AdminPage>
            <AuditHistory />
        </AdminPage>
    }
/>
                <Route path="/interview" element={<AdminPage>
                    <Interview />
                </AdminPage>} />
                <Route
                    path="/admin/pending-requests"
                    element={
                        <AdminPage>
                            <RequestList type="pending" />
                        </AdminPage>
                    }
                />

                <Route
                    path="/admin/approved-requests"
                    element={
                        <AdminPage>
                            <RequestList type="approved" />
                        </AdminPage>
                    }
                />

                <Route
                    path="/admin/selected-requests"
                    element={
                        <AdminPage>
                            <RequestList type="selected" />
                        </AdminPage>
                    }
                />


                {/* Admin — subscriptions */}
                <Route path="/admin/subscription-products" element={<AdminPage><SubscriptionProducts /></AdminPage>} />
                <Route path="/admin/subscription-plans" element={<AdminPage><SubscriptionPlans mode="admin" /></AdminPage>} />
                <Route path="/admin/subscription-management" element={<AdminPage><SubscriptionManagement /></AdminPage>} />

<Route
  path="/admin/contact-messages"
  element={
    <AdminPage>
      <ContactMessages />
    </AdminPage>
  }
/>

                {/* ================= TRAINER  (/trainer/...) ================= */}
                <Route path="/trainer/dashboard" element={<TrainerPage><TrainerDashboard /></TrainerPage>} />
                <Route
    path="/trainer/available-jobs"
    element={
        <TrainerPage>
            <AvailableJobs />
        </TrainerPage>
    }
/>
                <Route
    path="/trainer/my-applications"
    element={
        <TrainerPage>
            <MyApplication />
        </TrainerPage>
    }
/>
<Route
    path="/trainer/profile"
    element={
        <TrainerPage footer={false}>
            <TrainerProfile />
        </TrainerPage>
    }
/>
                  <Route
    path="/trainer/applications/:id"
    element={
        <TrainerPage>
            <TrainerApplicationDetails />
        </TrainerPage>
    }
/>
               <Route
    path="/trainer/interviews"
    element={
        <TrainerPage>
            <TrainerInterviews />
        </TrainerPage>
    }
/>
                <Route
                    path="/trainer/:trainerId"
                    element={
                        <TrainerPage footer={false}>
                            <TrainerProfile />
                        </TrainerPage>
                    }
                />
                <Route
                    path="/trainer/applications"
                    element={
                        <TrainerPage>
                            <MyApplication />
                        </TrainerPage>
                    }
                />
                {/* ================= PARTNER  (/partner/...) ================= */}
                <Route path="/partner/dashboard" element={<PartnerPage><PartnerDashboard /></PartnerPage>} />
                {/* Partner Notifications */}
<Route
    path="/partner/partner-notifications"
    element={
        <PartnerPage>
            <PartnerNotifications />
        </PartnerPage>
    }
/>

                {/* Profile */}
                <Route path="/partner/partner-profile" element={<PartnerPage><PartnerProfile /></PartnerPage>} />
                <Route path="/partner/partner-verification" element={<PartnerPage><PartnerVerification /></PartnerPage>} />

                {/* Jobs */}
                <Route path="/partner/create-job" element={<PartnerPage><CreateJob /></PartnerPage>} />
                <Route path="/partner/partner-jobs" element={<PartnerPage><Jobs /></PartnerPage>} />
                <Route path="/partner/application-job" element={<PartnerPage><ApplicationJob /></PartnerPage>} />
                <Route path="/partner/job-matches" element={<PartnerPage><JobMatches /></PartnerPage>} />
                <Route path="/job-matches" element={<AdminPage><AdminJobMatches /></AdminPage>} />

                {/* Trainers */}
              <Route
    path="/partner/search-trainers"
    element={
        <ProtectedRoute allowedRoles={["PARTNER", "RECRUITER"]}>
            <PartnerHeader />
            <SearchTrainers />
            <PartnerFooter />
        </ProtectedRoute>
    }
/>
    <Route
    path="/trainer-notifications"
    element={
        <ProtectedRoute allowedRoles={["ADMIN", "TRAINER"]}>
            <TrainerNotificationsAccess>
                <TrainerNotifications />
            </TrainerNotificationsAccess>
        </ProtectedRoute>
    }
/>
                <Route path="/partner/trainer-recently" element={<PartnerPage><TrainerRequests /></PartnerPage>} />
                {/* <Route path="/partner/hired-trainers" element={<PartnerPage><HiredTrainers /></PartnerPage>} /> */}

                {/* Training */}
                <Route path="/partner/training-projects" element={<PartnerPage><TrainingProjects /></PartnerPage>} />
                <Route path="/partner/training-requests" element={<PartnerPage><TrainingRequests /></PartnerPage>} />
                <Route path="/partner/training-schedule" element={<PartnerPage><TrainingSchedule /></PartnerPage>} />

                {/* Payments */}
                <Route path="/partner/partner-payments" element={<PartnerPage><PartnerPayments /></PartnerPage>} />
                <Route path="/partner/payment-history" element={<PartnerPage><PaymentHistory /></PartnerPage>} />

                {/* Notifications */}
                <Route path="/partner/partner-notifications" element={<PartnerPage><PartnerNotifications /></PartnerPage>} />
                <Route path="/partner/job-alerts" element={<PartnerPage><JobAlerts /></PartnerPage>} />

                {/* Freelancing */}
                <Route
    path="/partner/freelance-job"
    element={
        <PartnerPage>
            <FreelanceProjectPost />
        </PartnerPage>
    }
/>
               <Route
    path="/partner/freelance-project"
    element={
        <PartnerPage>
            <FreelanceProjects />
        </PartnerPage>
    }
/>
                {/* Subscription */}
                <Route path="/partner/subscription" element={<PartnerPage><SubscriptionPurchase /></PartnerPage>} />
                <Route path="/partner/subscription-plans" element={<PartnerPage><SubscriptionPlan /></PartnerPage>} />
                <Route
    path="/partner/subscriptions/checkout/:planId"
    element={
        <PartnerPage>
            <SubscriptionCheckout />
        </PartnerPage>
    }
/>
                {/* ================= EMPLOYEE  (/employee/...) ================= */}
                <Route path="/employee/dashboard" element={<EmployeePage><EmployeeDashboard /></EmployeePage>} />


                {/* ================= OLD URLS -> NEW URLS ================= */}
                {legacyRedirects.map(([from, to]) => (
                    <Route key={from} path={from} element={<Navigate to={to} replace />} />
                ))}

                           </Routes>
            </SessionTimeout>
        </BrowserRouter>
    );
}

export default App;