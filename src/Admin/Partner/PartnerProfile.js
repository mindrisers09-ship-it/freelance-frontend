import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import Swal from "sweetalert2";
import PartnerFooter from "../../component/PartnerFooter";
import PartnerHeader from "../../component/PartnerHeader";

const API_BASE = "https://freelance.certedtechnologies.com/api";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
];

/* ---------------------------------------------------------------
   Empty records
---------------------------------------------------------------- */

const emptyPartner = {
  id: "",
  name: "",
  designation: "",
  companyName: "",
  companyType: "",
  email: "",
  mobile: "",
  website: "",
  gst: "",
  pan: "",
  state: "",
  city: "",
  address: "",
  pincode: "",
  remark: "",
  status: "",
  createdAt: "",
  createdDate: "",
};

const emptyCompany = {
  id: "",
  partnerId: "",
  companyLegalName: "",
  companyDisplayName: "",
  companyDescription: "",
  industry: "",
  companySize: "",
  yearEstablished: "",
  officialEmail: "",
  officialPhone: "",
  alternatePhone: "",
  officialWebsite: "",
  registeredAddress: "",
  officeAddress: "",
  state: "",
  city: "",
  pincode: "",
  gstNumber: "",
  panNumber: "",
  linkedinUrl: "",
  facebookUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  aboutCompany: "",
  remark: "",
  status: "",
  logoFileName: "",
  gstCertificateFileName: "",
  panCardFileName: "",
  companyRegistrationFileName: "",
};

const blankCompany = (partnerId = "") => ({ ...emptyCompany, partnerId });

/* ---------------------------------------------------------------
   Configuration
---------------------------------------------------------------- */

const DOCUMENTS = {
  logo: {
    short: "LOGO",
    title: "Company Logo",
    description: "Upload your official company logo (PNG, JPG, JPEG or WEBP).",
    endpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/logo`,
    viewEndpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/logo`,
    accept: "image/png,image/jpeg,image/jpg,image/webp",
    fileKey: "logoFileName",
  },
  gst: {
    short: "GST",
    title: "GST Certificate",
    description: "Upload your valid GST registration certificate.",
    endpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/gst`,
    viewEndpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/gst`,
    accept: ".pdf,image/png,image/jpeg,image/jpg,.webp",
    fileKey: "gstCertificateFileName",
  },
  pan: {
    short: "PAN",
    title: "PAN Card",
    description: "Upload company PAN card.",
    endpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/pan`,
    viewEndpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/pan`,
    accept: ".pdf,image/png,image/jpeg,image/jpg,.webp",
    fileKey: "panCardFileName",
  },
  registration: {
    short: "REG",
    title: "Company Registration",
    description: "Upload company registration document.",
    endpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/registration-document`,
    viewEndpoint: (partnerId) =>
      `${API_BASE}/company-details/partner/${partnerId}/registration-document`,
    accept: ".pdf,image/png,image/jpeg,image/jpg,.webp",
    fileKey: "companyRegistrationFileName",
  },
};

const DOCUMENT_FILE_KEYS = Object.values(DOCUMENTS).map((d) => d.fileKey);

// Fields sent to the backend
const PARTNER_PAYLOAD_KEYS = [
  "name", "designation", "companyName", "companyType", "email", "mobile",
  "website", "gst", "pan", "state", "city", "address", "pincode", "remark",
];

const COMPANY_PAYLOAD_KEYS = [
  "companyLegalName", "companyDisplayName", "companyDescription", "industry",
  "companySize", "yearEstablished", "officialEmail", "officialPhone",
  "alternatePhone", "officialWebsite", "registeredAddress", "officeAddress",
  "state", "city", "pincode", "gstNumber", "panNumber", "linkedinUrl",
  "facebookUrl", "instagramUrl", "twitterUrl", "aboutCompany", "remark",
];

// Form layouts (locked = never editable, full = spans the whole row)
const PARTNER_INFO_FIELDS = [
  { key: "name", label: "Full Name" },
  { key: "designation", label: "Designation" },
  { key: "companyName", label: "Company Name" },
  { key: "companyType", label: "Company Type" },
  { key: "email", label: "Email", locked: true },
  { key: "mobile", label: "Mobile Number" },
  { key: "website", label: "Website" },
  { key: "status", label: "Status", locked: true },
];

const PARTNER_ADDRESS_FIELDS = [
  { key: "address", label: "Address", full: true },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "pincode", label: "Pincode" },
];

const COMPANY_FIELDS = [
  { key: "companyLegalName", label: "Legal Name" },
  { key: "companyDisplayName", label: "Display Name" },
  { key: "industry", label: "Industry" },
  { key: "companySize", label: "Company Size" },
  { key: "yearEstablished", label: "Year Established" },
  { key: "officialEmail", label: "Official Email" },
  { key: "officialPhone", label: "Official Phone" },
  { key: "alternatePhone", label: "Alternate Phone" },
  { key: "officialWebsite", label: "Website" },
  { key: "gstNumber", label: "GST Number" },
  { key: "panNumber", label: "PAN Number" },
];

const COMPANY_ADDRESS_FIELDS = [
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "pincode", label: "Pincode" },
];

const COMPANY_ADDRESS_TEXTAREAS = [
  { key: "registeredAddress", label: "Registered Address" },
  { key: "officeAddress", label: "Office Address" },
];

const COMPANY_SOCIAL_FIELDS = [
  { key: "linkedinUrl", label: "LinkedIn URL" },
  { key: "facebookUrl", label: "Facebook URL" },
  { key: "instagramUrl", label: "Instagram URL" },
  { key: "twitterUrl", label: "Twitter URL" },
];

// Maps every editable "section" of the page to what the modal needs to render.
const MODAL_CONFIG = {
  partnerInfo: {
    title: "Edit Partner Information",
    subtitle: "Basic information associated with your partner account.",
    source: "partner",
    fields: PARTNER_INFO_FIELDS,
  },
  partnerAddress: {
    title: "Edit Partner Address",
    subtitle: "Registered address information.",
    source: "partner",
    fields: PARTNER_ADDRESS_FIELDS,
  },
  companyDetails: {
    title: "Edit Company Details",
    subtitle: "Legal and business information of your company.",
    source: "company",
    fields: COMPANY_FIELDS,
    textareas: [
      { key: "companyDescription", label: "Company Description" },
      { key: "aboutCompany", label: "About Company" },
    ],
  },
  companyAddress: {
    title: "Edit Company Address",
    subtitle: "Official company address and location details.",
    source: "company",
    fields: COMPANY_ADDRESS_FIELDS,
    textareas: COMPANY_ADDRESS_TEXTAREAS,
  },
  companySocial: {
    title: "Edit Social Links",
    subtitle: "Social media profiles for your company.",
    source: "company",
    fields: COMPANY_SOCIAL_FIELDS,
  },
  additional: {
    title: "Edit Additional Information",
    subtitle: "Additional remarks related to your company profile.",
    source: "company",
    fields: [],
    textareas: [{ key: "remark", label: "Remark" }],
  },
};

/* ---------------------------------------------------------------
   Helpers
---------------------------------------------------------------- */

const isFilled = (value) =>
  value !== null && value !== undefined && String(value).trim() !== "";

const getLoggedUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Invalid user in localStorage:", error);
    return null;
  }
};

const getAuthHeaders = (additionalHeaders = {}) => {
  const token = localStorage.getItem("token");

  return {
    ...additionalHeaders,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// Reads the body as JSON when possible, otherwise as plain text.
const parseResponse = async (response) => {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const getErrorMessage = (data, fallback) => {
  if (!data) return fallback;
  if (typeof data === "string") return data;
  return data.message || data.error || data.details || data.msg || fallback;
};

const sendJson = (url, method, body) =>
  fetch(url, {
    method,
    headers: getAuthHeaders({
      "Content-Type": "application/json",
      Accept: "application/json",
    }),
    body: JSON.stringify(body),
  });

// Accepts a plain array, or an array inside { data } / { content }.
const extractList = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

const normalizePartner = (data) => ({ ...emptyPartner, ...(data || {}) });

// Handles both { id, companyLegalName } and { companyDetails: { id, companyLegalName } }
const normalizeCompany = (data, partnerId = "") => {
  let source = data && typeof data === "object" ? data : {};

  if (
    source.companyDetails &&
    typeof source.companyDetails === "object" &&
    !source.companyLegalName &&
    !source.companyDisplayName
  ) {
    source = source.companyDetails;
  }

  return {
    ...emptyCompany,
    ...source,
    partnerId: source.partnerId || partnerId || "",
  };
};

const buildPartnerPayload = (partner) => ({
  ...Object.fromEntries(
    PARTNER_PAYLOAD_KEYS.map((key) => [key, partner[key] || ""])
  ),
  status: partner.status || null,
});

const buildCompanyPayload = (company, partnerId) => ({
  partnerId,
  ...Object.fromEntries(
    COMPANY_PAYLOAD_KEYS.map((key) => [key, company[key] || ""])
  ),
  status: company.status || null,
});

// A company record is only created once the user has actually typed something.
const hasCompanyData = (company) => {
  const ignored = ["id", "partnerId", "status", ...DOCUMENT_FILE_KEYS];

  return Object.entries(company || {}).some(
    ([key, value]) => !ignored.includes(key) && isFilled(value)
  );
};

const validateDocument = (type, file) => {
  if (!file) {
    throw new Error("Please select a document.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File size must be 10 MB or less.");
  }

  if (type === "logo" && !file.type.startsWith("image/")) {
    throw new Error("Company logo must be an image.");
  }

  if (type !== "logo" && !ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
    throw new Error("Only PDF, JPG, JPEG, PNG or WEBP files are allowed.");
  }
};

/* ---------------------------------------------------------------
   Styles
---------------------------------------------------------------- */


const styles = `
.partner-profile-page {
  /* ---- WORKDO HOME Premium Colours ---- */
  --primary: #0B2D6B;
  --primary-soft: #1E63E9;
  --secondary: #7315C7;
  --accent: #FF8A00;
  --orange: #FF8A00;
  --deep-orange: #FF5A00;
  --bg: #EEF3FA;
  --text: #10264D;
  --muted: #64748B;
  --border: #DCE6F5;

  --success: #15803D;
  --success-bg: #DCFCE7;
  --danger: #B91C1C;
  --danger-bg: #FEE2E2;
  --warning: #A16207;
  --warning-bg: #FEF3C7;

  /* ---- Font scale ---- */
  --fs-2xs: 10.5px;
  --fs-xs: 11px;
  --fs-sm: 12px;
  --fs-base: 13px;
  --fs-md: 14px;
  --fs-lg: 16px;
  --fs-xl: 18px;
  --fs-hero: 26px;

  /* ---- Radius, spacing, motion ---- */
  --r-sm: 10px;
  --r-md: 12px;
  --r-lg: 18px;
  --gap: 18px;
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
  --t-fast: 0.18s var(--ease);
  --t-base: 0.28s var(--ease);
  --shadow-sm: 0 4px 16px rgba(11, 45, 107, 0.06);
  --shadow-md: 0 12px 30px rgba(11, 45, 107, 0.12);

  max-width: 1180px;
  margin: 0 auto;
  min-height: 100vh;
  padding: 18px;
  background: #F3F7FD;
  color: var(--text);
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: var(--fs-base);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  animation: profileFadeIn 0.45s var(--ease);
}

.partner-profile-page *,
.partner-profile-page *::before,
.partner-profile-page *::after {
  box-sizing: border-box;
}

.partner-profile-page input,
.partner-profile-page textarea,
.partner-profile-page button {
  font-family: inherit;
}

@keyframes profileFadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes profileSlideIn {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes profileSlideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes modalFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes modalPopIn {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* ---------- Hero ---------- */

.profile-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: var(--gap);
  padding: 18px 20px;
  border-radius: 14px;
  color: #FFFFFF;
  background: linear-gradient(
    120deg,
    #0B2D6B 0%,
    #1E63E9 48%,
    #7315C7 78%,
    #FF5A00 100%
  );
  box-shadow: 0 16px 40px rgba(11, 45, 107, 0.22);
}

.hero-left {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
}

.company-avatar {
  width: 72px;
  height: 72px;
  min-width: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.15);
  font-size: 28px;
  font-weight: 800;
  transition: background var(--t-base), color var(--t-base);
}

.company-avatar.has-logo {
  background: #FF8A00;
  border-color: transparent;
  color: #0B2D6B;
}

.hero-content {
  min-width: 0;
}

.hero-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-title-row h1 {
  margin: 0;
  color: #FFFFFF;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.4px;
}

.hero-designation {
  margin: 4px 0 12px;
  font-size: var(--fs-md);
  opacity: 0.88;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  font-size: var(--fs-sm);
}

.hero-meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  opacity: 0.92;
}

.hero-actions {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
}

.status-badge {
  padding: 4px 11px;
  border-radius: 999px;
  background: #FF8A00;
  color: #0B2D6B;
  font-size: var(--fs-2xs);
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.status-badge.active,
.status-badge.approved {
  background: var(--success-bg);
  color: var(--success);
}

.status-badge.pending {
  background: var(--warning-bg);
  color: var(--warning);
}

.status-badge.inactive,
.status-badge.rejected,
.status-badge.blocked {
  background: var(--danger-bg);
  color: var(--danger);
}

/* ---------- Buttons ---------- */

.btn {
  padding: 10px 18px;
  border: 1px solid transparent;
  border-radius: var(--r-md);
  font-size: var(--fs-sm);
  font-weight: 700;
  cursor: pointer;
  transition: transform var(--t-fast), box-shadow var(--t-fast),
    background var(--t-fast), opacity var(--t-fast);
}

.btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.btn:active:not(:disabled) {
  transform: translateY(0);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn:focus-visible,
.upload-button:focus-within {
  outline: 3px solid rgba(30, 99, 233, 0.4);
  outline-offset: 2px;
}

.btn-light {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.35);
  color: #FFFFFF;
}

.btn-light:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.26);
}

.btn-accent {
  background: #FF8A00;
  color: #0B2D6B;
}

.btn-accent:hover:not(:disabled) {
  background: #FF5A00;
  color: #FFFFFF;
  box-shadow: 0 8px 20px rgba(255, 90, 0, 0.3);
}

.btn-primary {
  background: #1E63E9;
  color: #FFFFFF;
  box-shadow: 0 8px 20px rgba(30, 99, 233, 0.25);
}

.btn-primary:hover:not(:disabled) {
  background: #0B2D6B;
  color: #FFFFFF;
  opacity: 1;
  transform: none;
  box-shadow: 0 8px 20px rgba(11, 45, 107, 0.25);
}

.btn-outline {
  background: #FFFFFF;
  border-color: var(--border);
  color: #0B2D6B;
}

.btn-outline:hover:not(:disabled) {
  border-color: #1E63E9;
  color: #1E63E9;
}

/* ---------- Alerts ---------- */

.alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 10px 0;
  padding: 10px 12px;
  border-radius: var(--r-md);
  font-size: var(--fs-sm);
  animation: profileSlideIn 0.3s var(--ease);
}

.alert strong {
  display: block;
  margin-bottom: 1px;
  font-size: var(--fs-base);
}

.alert p {
  margin: 0;
}

.alert-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #FFFFFF;
  font-size: var(--fs-sm);
  font-weight: 800;
}

.alert-success { background: var(--success-bg); color: var(--success); }
.alert-success .alert-icon { background: var(--success); }
.alert-error { background: var(--danger-bg); color: var(--danger); }
.alert-error .alert-icon { background: var(--danger); }

/* ---------- Quick stats ---------- */

.quick-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 12px 0;
}

.quick-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #FFFFFF;
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  transition: transform var(--t-base), box-shadow var(--t-base);
}

.quick-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.quick-card-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-md);
  font-size: var(--fs-sm);
  font-weight: 800;
}

.quick-card-icon.purple {
  background: rgba(115, 21, 199, 0.1);
  color: #7315C7;
}

.quick-card-icon.green {
  background: var(--success-bg);
  color: var(--success);
}

.quick-card-icon.yellow {
  background: rgba(255, 138, 0, 0.16);
  color: #A16207;
}

.quick-card span {
  display: block;
  color: var(--muted);
  font-size: var(--fs-xs);
}

.quick-card strong {
  color: #0B2D6B;
  font-size: var(--fs-xl);
  font-weight: 800;
  line-height: 1.3;
}

/* ---------- Layout ---------- */

.profile-layout {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  align-items: start;
  gap: 14px;
}

.profile-sidebar {
  position: sticky;
  top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar-card,
.profile-section {
  background: #FFFFFF;
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-sm);
}

.sidebar-card {
  padding: 14px;
}

.sidebar-profile {
  text-align: center;
}

.sidebar-avatar {
  width: 64px;
  height: 64px;
  margin: 0 auto 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  background: linear-gradient(135deg, #0B2D6B, #1E63E9 60%, #7315C7);
  color: #FFFFFF;
  font-size: 24px;
  font-weight: 800;
}

.sidebar-profile h3 {
  margin: 0 0 2px;
  color: #0B2D6B;
  font-size: var(--fs-lg);
  font-weight: 800;
}

.sidebar-profile p {
  margin: 0;
  color: var(--muted);
  font-size: var(--fs-sm);
}

.sidebar-divider {
  height: 1px;
  margin: 16px 0;
  background: var(--border);
}

.sidebar-item + .sidebar-item {
  margin-top: 12px;
}

.sidebar-item span {
  display: block;
  margin-bottom: 1px;
  color: var(--muted);
  font-size: var(--fs-xs);
}

.sidebar-item strong {
  font-size: var(--fs-base);
  font-weight: 600;
  word-break: break-word;
}

.strength-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.strength-header h3 {
  margin: 0;
  font-size: var(--fs-md);
}

.strength-header strong {
  color: #1E63E9;
  font-size: var(--fs-md);
}

.progress-track {
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: #E7EEFC;
}

.progress-value {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1E63E9, #7315C7, #FF8A00);
  transition: width 0.6s var(--ease);
}

.strength-text {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: var(--fs-xs);
  line-height: 1.6;
}

.info-card {
  display: flex;
  gap: 10px;
  background: rgba(255, 138, 0, 0.08);
  border-color: rgba(255, 138, 0, 0.22);
}

.info-card-icon {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--success-bg);
  color: var(--success);
  font-size: var(--fs-sm);
  font-weight: 800;
}

.info-card h4 {
  margin: 0 0 2px;
  font-size: var(--fs-base);
}

.info-card p {
  margin: 0;
  color: var(--muted);
  font-size: var(--fs-xs);
  line-height: 1.6;
}

/* ---------- Main content ---------- */

.profile-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.profile-section {
  padding: 16px;
  border-radius: 12px;
}

.section-head-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.section-head-row .section-title {
  margin: 0;
}

.section-title {
  margin-bottom: 16px;
}

.section-eyebrow {
  margin-bottom: 2px;
  color: #7315C7;
  font-size: var(--fs-xs);
  font-weight: 800;
}

.section-title h2 {
  margin: 0 0 2px;
  color: #0B2D6B;
  font-size: var(--fs-lg);
  font-weight: 800;
}

.section-title p {
  margin: 0;
  color: var(--muted);
  font-size: var(--fs-sm);
}

.section-btn {
  border: 0;
  border-radius: 7px;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity var(--t-fast), transform var(--t-fast);
}

.section-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.section-btn.edit {
  background: #1E63E9;
  color: #FFFFFF;
}

.section-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* ---------- Form ---------- */

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.field-full {
  grid-column: 1 / -1;
}

.field label {
  color: #243B64;
  font-size: 11px;
  font-weight: 700;
}

.field input,
.field textarea {
  width: 100%;
  min-height: 38px;
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  background: #FFFFFF;
  color: var(--text);
  font-size: 13px;
  outline: none;
  transition: border-color var(--t-fast), box-shadow var(--t-fast),
    background var(--t-base), color var(--t-base);
}

.field input:hover:not(:disabled),
.field textarea:hover:not(:disabled) {
  border-color: #A9C5F8;
}

.field input:focus,
.field textarea:focus {
  border-color: #1E63E9;
  box-shadow: 0 0 0 3px rgba(30, 99, 233, 0.14);
}

.field input:disabled,
.field textarea:disabled {
  background: #F1F5FA;
  color: var(--muted);
  cursor: not-allowed;
}

.field textarea {
  min-height: 96px;
  line-height: 1.6;
  resize: vertical;
}

.textarea-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 10px;
  margin-top: 16px;
}

.textarea-grid .field-full {
  grid-column: auto;
}

/* ---------- Documents ---------- */

.document-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.document-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #F8FAFF;
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  transition: transform var(--t-base), box-shadow var(--t-base),
    border-color var(--t-base);
}

.document-card:hover {
  transform: translateY(-2px);
  border-color: #A9C5F8;
  box-shadow: var(--shadow-md);
}

.document-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.document-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-md);
  background: linear-gradient(135deg, #0B2D6B, #1E63E9);
  color: #FFFFFF;
  font-size: var(--fs-2xs);
  font-weight: 800;
}

.document-card .status {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: var(--fs-2xs);
  font-weight: 700;
}

.document-card .status.success {
  background: var(--success-bg);
  color: var(--success);
}

.document-card .status.pending {
  background: var(--warning-bg);
  color: var(--warning);
}

.document-card h3 {
  margin: 2px 0 0;
  color: #0B2D6B;
  font-size: 14px;
  font-weight: 800;
}

.document-card p {
  margin: 5px 0 8px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}

.uploaded-file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px;
  border-radius: var(--r-sm);
  background: var(--success-bg);
}

.file-check {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--success);
  color: #FFFFFF;
  font-size: var(--fs-xs);
}

.file-info {
  min-width: 0;
}

.file-info strong {
  display: block;
  overflow: hidden;
  color: var(--success);
  font-size: var(--fs-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-info span {
  color: var(--muted);
  font-size: var(--fs-2xs);
}

.no-file {
  padding: 10px;
  border: 1px dashed #CBD5E1;
  border-radius: var(--r-sm);
  color: var(--muted);
  font-size: var(--fs-sm);
  text-align: center;
}

.upload-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 14px;
  border-radius: var(--r-md);
  background: #1E63E9;
  color: #FFFFFF;
  font-size: var(--fs-sm);
  font-weight: 700;
  cursor: pointer;
  transition: background var(--t-fast), opacity var(--t-fast),
    transform var(--t-fast);
}

.upload-button:hover {
  background: #0B2D6B;
}

.upload-button:active {
  transform: scale(0.99);
}

.upload-button.uploading {
  opacity: 0.7;
  cursor: progress;
}

.upload-button input {
  display: none;
}

.document-card small {
  color: var(--muted);
  font-size: var(--fs-2xs);
  text-align: center;
}

.document-note {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin-top: 14px;
  padding: 10px 14px;
  border-radius: var(--r-md);
  background: rgba(255, 138, 0, 0.12);
  border: 1px solid rgba(255, 138, 0, 0.2);
  font-size: var(--fs-sm);
}

.document-note span {
  color: var(--muted);
}

/* ---------- Edit modal ---------- */

.modal-overlay {
  --primary: #0B2D6B;
  --primary-soft: #1E63E9;
  --secondary: #7315C7;
  --accent: #FF8A00;
  --border: #DCE6F5;
  --muted: #64748B;

  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(11, 45, 107, 0.58);
  backdrop-filter: blur(5px);
  animation: modalFadeIn 0.2s ease;
}

.modal-card {
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid rgba(30, 99, 233, 0.16);
  border-radius: 16px;
  box-shadow: 0 24px 65px rgba(11, 45, 107, 0.25);
  animation: modalPopIn 0.22s ease;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 26px;
  background: #F3F7FD;
  border-bottom: 1px solid #DCE6F5;
}

.modal-header h2 {
  margin: 0 0 4px;
  color: #0B2D6B;
  font-size: 19px;
  font-weight: 800;
}

.modal-header p {
  margin: 0;
  color: #64748B;
  font-size: 14px;
}

.modal-close {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  background: #E7EEFC;
  color: #0B2D6B;
  font-size: 17px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.modal-close:hover:not(:disabled) {
  background: #D4E2FC;
}

.modal-body {
  padding: 24px 26px;
  overflow-y: auto;
  background: #FFFFFF;
}

.modal-body .form-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
  row-gap: 14px;
}

.modal-body .field label {
  color: #243B64;
  font-size: 13px;
  font-weight: 700;
}

.modal-body .field input,
.modal-body .field textarea {
  min-height: 44px;
  padding: 10px 13px;
  border: 1px solid #DCE6F5;
  border-radius: 8px;
  background: #FFFFFF;
  color: #10264D;
  font-size: 14px;
}

.modal-body .field input:focus,
.modal-body .field textarea:focus {
  border-color: #1E63E9;
  box-shadow: 0 0 0 3px rgba(30, 99, 233, 0.13);
}

.modal-body .field input:disabled {
  background: #F1F5FA;
  color: #64748B;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 26px;
  background: #F8FAFF;
  border-top: 1px solid #DCE6F5;
}

/* Cancel button */
.modal-overlay .modal-footer .btn-outline {
  min-width: 115px;
  background: #FFFFFF;
  border: 1px solid #1E63E9;
  color: #1E63E9;
  opacity: 1;
}

/* Save Changes button */
.modal-overlay .modal-footer .btn-primary {
  min-width: 155px;
  padding: 11px 20px;
  background: #1E63E9;
  border: 1px solid #1E63E9;
  color: #FFFFFF;
  opacity: 1;
  filter: none;
  box-shadow: 0 5px 14px rgba(30, 99, 233, 0.2);
  transform: none;
}

/* Save Changes hover - keep the button fully visible */
.partner-profile-page .modal-footer .btn-primary:hover:not(:disabled),
.modal-overlay .modal-footer .btn-primary:hover:not(:disabled) {
  background: #0B2D6B !important;
  border-color: #0B2D6B !important;
  color: #FFFFFF !important;
  opacity: 1 !important;
  filter: none !important;
  transform: none !important;
  box-shadow: 0 5px 14px rgba(11, 45, 107, 0.2) !important;
}

/* Active and focus states */
.modal-overlay .modal-footer .btn-primary:active:not(:disabled),
.modal-overlay .modal-footer .btn-primary:focus:not(:disabled) {
  background: #0B2D6B !important;
  color: #FFFFFF !important;
  opacity: 1 !important;
  transform: none !important;
}

/* Disabled state while saving */
.modal-overlay .modal-footer .btn-primary:disabled {
  background: #1E63E9;
  border-color: #1E63E9;
  color: #FFFFFF;
  opacity: 0.75;
  cursor: not-allowed;
}

@media (max-width: 900px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }

  .profile-sidebar {
    display: none;
  }

  .document-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .partner-profile-page {
    padding: 14px;
  }

  .profile-hero {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-actions {
    width: 100%;
  }

  .hero-actions .btn {
    flex: 1;
  }

  .quick-stats {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .modal-overlay {
    padding: 12px;
  }

  .modal-card {
    max-height: 94vh;
  }

  .modal-header,
  .modal-body {
    padding: 18px;
  }

  .modal-footer {
    padding: 14px 18px;
  }

  .modal-body .form-grid {
    grid-template-columns: 1fr;
  }

  .modal-footer .btn {
    flex: 1;
  }
}

@media (max-width: 480px) {
  .hero-left {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-title-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  .field input,
  .field textarea {
    font-size: 16px;
  }

  .save-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .save-actions .btn {
    flex: 1;
  }

  .modal-card {
    max-height: 92vh;
  }
}

@media (prefers-reduced-motion: reduce) {
  .partner-profile-page,
  .partner-profile-page *,
  .partner-profile-page *::before,
  .partner-profile-page *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;


/* ---------------------------------------------------------------
   Small components
---------------------------------------------------------------- */

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  disabled = false,
  type = "text",
  fullWidth = false,
}) {
  const id = useId();

  return (
    <div className={`field${fullWidth ? " field-full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value ?? ""}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange, disabled = false }) {
  const id = useId();

  return (
    <div className="field field-full">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        value={value ?? ""}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}

function DocumentCard({
  type,
  fileName,
  uploading,
  disabled,
  onUpload,
  onView,
}) {
  const config = DOCUMENTS[type];
  const uploaded = Boolean(fileName);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      onUpload(type, file);
    }

    // Lets the user pick the same file again later.
    e.target.value = "";
  };

  return (
    <div className="document-card">
      <div className="document-top">
        <div className="document-icon">{config.short}</div>

        {uploaded ? (
          <span className="status success">✓ Uploaded</span>
        ) : (
          <span className="status pending">Pending</span>
        )}
      </div>

      <h3>{config.title}</h3>
      <p>{config.description}</p>

      {uploaded ? (
        <div className="uploaded-file">
          <div className="file-check">✓</div>
          <div className="file-info">
            <strong>{fileName}</strong>
            <span>Saved in database</span>
          </div>
        </div>
      ) : (
        <div className="no-file">No document uploaded</div>
      )}

      <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
        {uploaded && (
          <button
            type="button"
            className="btn btn-outline"
            style={{ flex: 1 }}
            onClick={() => onView?.(type)}
            disabled={uploading}
          >
            View
          </button>
        )}

        <label
          className={`upload-button${uploading ? " uploading" : ""}`}
          style={{ flex: 1 }}
        >
          {uploading ? "Uploading..." : uploaded ? "Replace" : "Upload"}

          <input
            type="file"
            accept={config.accept}
            disabled={uploading || disabled}
            onChange={handleFileChange}
          />
        </label>
      </div>

      <small>Maximum file size: 10 MB</small>
    </div>
  );
}

// The single edit modal used by every section on the page.
function EditModal({ config, draft, onChange, onCancel, onSave, saving }) {
  if (!config) return null;

  return (
    <div className="modal-overlay" onClick={saving ? undefined : onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{config.title}</h2>
            {config.subtitle && <p>{config.subtitle}</p>}
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onCancel}
            disabled={saving}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          {config.fields.length > 0 && (
            <div className="form-grid">
              {config.fields.map(({ key, label, full, locked }) => (
                <Field
                  key={key}
                  label={label}
                  value={draft[key]}
                  disabled={locked}
                  fullWidth={full}
                  onChange={(value) => onChange(key, value)}
                />
              ))}
            </div>
          )}

          {config.textareas?.length > 0 && (
            <div className="textarea-grid">
              {config.textareas.map(({ key, label }) => (
                <TextAreaField
                  key={key}
                  label={label}
                  value={draft[key]}
                  onChange={(value) => onChange(key, value)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Page
---------------------------------------------------------------- */

export default function PartnerProfile() {
  const [partner, setPartner] = useState(emptyPartner);
  const [company, setCompany] = useState(emptyCompany);
  const [logoUrl, setLogoUrl] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingType, setUploadingType] = useState("");

  // Which section's modal is open (null = none) and its draft values.
  const [modalSection, setModalSection] = useState(null);
  const [modalDraft, setModalDraft] = useState({});

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loggedUser = useMemo(() => getLoggedUser(), []);

  const applyPartner = useCallback((value) => setPartner(value), []);
  const applyCompany = useCallback((value) => setCompany(value), []);

  /* ---------------- Load data ---------------- */

  const fetchCompanyDetails = useCallback(
    async (partnerId) => {
      if (!partnerId) {
        applyCompany({ ...emptyCompany });
        return null;
      }

      try {
        const response = await fetch(
          `${API_BASE}/company-details/partner/${partnerId}`,
          {
  headers: getAuthHeaders({
    Accept: "application/json",
  }),
}
        );

        // No company record yet: show an empty form.
        if (response.status === 404) {
          const blank = blankCompany(partnerId);
          applyCompany(blank);
          return null;
        }

        const data = await parseResponse(response);

        if (!response.ok) {
          throw new Error(
            getErrorMessage(data, "Unable to load company details.")
          );
        }

        const normalized = normalizeCompany(data, partnerId);
        applyCompany(normalized);
        return normalized;
      } catch (err) {
        console.error("Company details error:", err);
        applyCompany(blankCompany(partnerId));
        return null;
      }
    },
    [applyCompany]
  );

  const fetchPartner = useCallback(
    async (showLoader = true) => {
      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      try {
        const response = await fetch(`${API_BASE}/partners/all`, {
          headers: getAuthHeaders({
  Accept: "application/json",
}),
        });

        const data = await parseResponse(response);

        if (!response.ok) {
          throw new Error(getErrorMessage(data, "Unable to load partners."));
        }

        const email = loggedUser?.email?.trim()?.toLowerCase();

        const found = extractList(data).find(
          (item) => item?.email?.trim()?.toLowerCase() === email
        );

        if (!found) {
          throw new Error(
            `Partner profile not found for ${
              loggedUser?.email || "logged-in user"
            }.`
          );
        }

        const normalized = normalizePartner(found);
        applyPartner(normalized);

        await fetchCompanyDetails(normalized.id);
      } catch (err) {
        console.error("Partner profile error:", err);
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [applyPartner, fetchCompanyDetails, loggedUser]
  );

  useEffect(() => {
    fetchPartner(true);
  }, [fetchPartner]);

  useEffect(() => {
  let objectUrl = "";

  const loadCompanyLogo = async () => {
    if (!partner.id || !company.logoFileName) {
      setLogoUrl("");
      return;
    }

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken");

    if (!token) {
      setLogoUrl("");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE}/company-details/partner/${partner.id}/logo`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "image/*",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Logo request failed: HTTP ${response.status}`);
      }

      const blob = await response.blob();

      objectUrl = URL.createObjectURL(blob);
      setLogoUrl(objectUrl);
    } catch (error) {
      console.error("Company logo loading error:", error);
      setLogoUrl("");
    }
  };

  loadCompanyLogo();

  return () => {
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
  };
}, [partner.id, company.logoFileName]);

  /* ---------------- Save (used by the modal) ---------------- */

  const savePartnerData = async (data) => {
    if (!data.id) {
      throw new Error("Partner ID is missing.");
    }

    const response = await sendJson(
      `${API_BASE}/partners/${data.id}`,
      "PUT",
      buildPartnerPayload(data)
    );

    const resData = await parseResponse(response);

    if (!response.ok) {
      throw new Error(
        getErrorMessage(resData, "Partner details could not be saved.")
      );
    }

    const returned = resData && typeof resData === "object" ? resData : {};
    const merged = normalizePartner({ ...data, ...returned });
    applyPartner(merged);
    return merged;
  };

  const saveCompanyData = async (data) => {
    if (!partner.id) {
      throw new Error("Partner ID is missing.");
    }

    const isUpdate = Boolean(data.id);

    const response = await sendJson(
      isUpdate
        ? `${API_BASE}/company-details/${data.id}`
        : `${API_BASE}/company-details`,
      isUpdate ? "PUT" : "POST",
      buildCompanyPayload(data, partner.id)
    );

    const resData = await parseResponse(response);

    if (!response.ok) {
      throw new Error(
        getErrorMessage(resData, "Company details could not be saved.")
      );
    }

    let saved = normalizeCompany(resData, partner.id);

    // The backend may not return the record, so load it again.
    if (!saved.id) {
      const fresh = await fetchCompanyDetails(partner.id);
      if (fresh) saved = fresh;
    }

    applyCompany(saved);
    return saved;
  };

  /* ---------------- Modal handling ---------------- */

  const openModal = (section) => {
    const config = MODAL_CONFIG[section];
    if (!config) return;

    const source = config.source === "partner" ? partner : company;
    setModalDraft({ ...source });
    setModalSection(section);
    setError("");
    setSuccess("");
  };

  const closeModal = () => {
    if (saving) return;
    setModalSection(null);
    setModalDraft({});
  };

  const updateModalField = (key, value) =>
    setModalDraft((prev) => ({ ...prev, [key]: value }));

  const handleModalSave = async () => {
    const config = MODAL_CONFIG[modalSection];
    if (!config) return;

    setError("");
    setSaving(true);

    try {
      if (config.source === "partner") {
        await savePartnerData({ ...partner, ...modalDraft });
      } else {
        const draftCompany = { ...company, ...modalDraft };
        if (!company.id && !hasCompanyData(draftCompany)) {
          throw new Error(
            "Please enter at least one company detail before saving."
          );
        }
        await saveCompanyData(draftCompany);
      }

      setModalSection(null);
      setModalDraft({});
      setSuccess("Changes saved successfully.");

      await Swal.fire({
        icon: "success",
        title: "Saved!",
        text: "Your changes have been updated successfully.",
        confirmButtonColor: "#0B2D6B",
        timer: 2000,
        timerProgressBar: true,
      });
    } catch (err) {
      console.error("Save error:", err);
      const message = err.message || "Unable to save changes.";
      setError(message);

      Swal.fire({
        icon: "error",
        title: "Update failed",
        text: message,
        confirmButtonColor: "#0B2D6B",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleRefresh = async () => {
    setSuccess("");
    setError("");
    await fetchPartner(false);
  };

  /* ---------------- Documents ---------------- */

  // Upload endpoints in CompanyDetailsController use PARTNER ID,
  // not CompanyDetails ID. The backend expects @RequestParam("file").
  const uploadDocument = async (type, file) => {
    setError("");
    setSuccess("");

    try {
      validateDocument(type, file);

      if (!partner.id) {
        throw new Error("Partner ID is missing. Cannot upload document.");
      }

      setUploadingType(type);

      const config = DOCUMENTS[type];
      if (!config) {
        throw new Error("Invalid document type.");
      }

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(config.endpoint(partner.id), {
  method: "POST",
  headers: getAuthHeaders({
    Accept: "application/json",
  }),
  body: formData,
});

      const data = await parseResponse(response);

      if (!response.ok) {
        throw new Error(getErrorMessage(data, `${config.title} upload failed.`));
      }

      // Controller returns CompanyDetailsResponse after upload.
      if (data && typeof data === "object" && !Array.isArray(data)) {
        const updated = normalizeCompany(data, partner.id);
        applyCompany(updated);
      } else {
        const fresh = await fetchCompanyDetails(partner.id);
        if (!fresh) {
          throw new Error(
            `${config.title} uploaded, but company details could not be refreshed.`
          );
        }
      }

      setSuccess(`${config.title} uploaded successfully.`);

      await Swal.fire({
        icon: "success",
        title: "Uploaded!",
        text: `${config.title} was uploaded successfully.`,
        confirmButtonColor: "#0B2D6B",
        timer: 2000,
        timerProgressBar: true,
      });
    } catch (err) {
      console.error(`${type} upload error:`, err);
      const message =
        err.message || `${DOCUMENTS[type]?.title || "Document"} upload failed.`;
      setError(message);

      Swal.fire({
        icon: "error",
        title: "Upload failed",
        text: message,
        confirmButtonColor: "#0B2D6B",
      });
    } finally {
      setUploadingType("");
    }
  };

  // Opens the GET endpoint provided by CompanyDetailsController.

const openDocument = async (type) => {
  let previewWindow = null;
  let fileURL = null;

  try {
    if (!partner.id) {
      throw new Error("Partner ID is missing.");
    }

    const config = DOCUMENTS[type];

    if (!config?.viewEndpoint) {
      throw new Error("Document view endpoint is not configured.");
    }

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken");

    if (!token) {
      throw new Error("Session expired. Please login again.");
    }

    // Open a blank tab immediately to avoid popup blocking.
    previewWindow = window.open("about:blank", "_blank");

    const response = await fetch(config.viewEndpoint(partner.id), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "*/*",
      },
    });

    if (!response.ok) {
      throw new Error(
        `Unable to open document. HTTP ${response.status}`
      );
    }

    const blob = await response.blob();

    if (!blob.size) {
      throw new Error("The document returned by the server is empty.");
    }

    fileURL = URL.createObjectURL(blob);

    if (previewWindow && !previewWindow.closed) {
      previewWindow.location.href = fileURL;
    } else {
      // Fallback if the browser blocks the new tab.
      const link = document.createElement("a");
      link.href = fileURL;
      link.download =
        company[config.fileKey] || `${config.title}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    // Keep the object URL alive while the document is being viewed.
    setTimeout(() => {
      URL.revokeObjectURL(fileURL);
    }, 60000);

  } catch (error) {
    if (previewWindow && !previewWindow.closed) {
      previewWindow.close();
    }

    console.error("Document viewing error:", error);

    Swal.fire({
      icon: "error",
      title: "Unable to Open Document",
      text: error.message || "Something went wrong while opening the document.",
      confirmButtonColor: "#0B2D6B",
    });
  }
};


  /* ---------------- Derived values ---------------- */

  const uploadedCount = DOCUMENT_FILE_KEYS.filter((key) =>
    isFilled(company[key])
  ).length;

 const completion = useMemo(() => {
  const requiredFields = [
    partner.name,
    partner.email,
    partner.mobile,
    partner.companyName,
    partner.city,
    partner.state,
    partner.address,

    company.companyLegalName,
    company.industry,
    company.officialEmail,
    company.officialPhone,
    company.registeredAddress,
    company.panNumber,
    company.gstNumber,
  ];

  const filledFields = requiredFields.filter(isFilled).length;

  return Math.round((filledFields / requiredFields.length) * 100);
}, [partner, company]);

  const companyTitle =
    company.companyDisplayName ||
    company.companyLegalName ||
    partner.companyName ||
    partner.name;

  const initial = (companyTitle || "C").charAt(0).toUpperCase();
  const designation = partner.designation || "Business Partner";
  const status = partner.status || company.status || "ACTIVE";
  const location = [partner.city, partner.state].filter(Boolean).join(", ");

  const renderReadOnlyFields = (fields, data) =>
    fields.map(({ key, label, full }) => (
      <Field key={key} label={label} value={data[key]} disabled fullWidth={full} />
    ));

  /* ---------------- Render ---------------- */

  if (loading) {
    return (
      <>
        <style>{styles}</style>

        <div className="profile-loading">
          <div className="loading-spinner" />
          <h3>Loading Partner Profile...</h3>
          <p>Please wait...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <PartnerHeader />

      <div className="partner-profile-page">
        {/* ================= HERO ================= */}
        <section className="profile-hero">
          <div className="hero-left">
            <div className={`company-avatar${company.logoFileName ? " has-logo" : ""}`}>
              {company.logoFileName && logoUrl ? (
  <img
    src={logoUrl}
    alt={`${companyTitle || "Company"} logo`}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "contain",
    }}
  />
) : (
  initial
)}
            </div>

            <div className="hero-content">
              <div className="hero-title-row">
                <h1>{companyTitle || "Partner Profile"}</h1>

                <span className={`status-badge ${String(status).toLowerCase()}`}>
                  {status}
                </span>
              </div>

              <p className="hero-designation">{designation}</p>

              <div className="hero-meta">
                {partner.email && (
                  <span>
                    <strong>✉</strong>
                    {partner.email}
                  </span>
                )}

                {location && (
                  <span>
                    <strong>⌖</strong>
                    {location}
                  </span>
                )}

                {partner.mobile && (
                  <span>
                    <strong>☎</strong>
                    {partner.mobile}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-light"
              onClick={handleRefresh}
              disabled={refreshing || saving}
            >
              {refreshing ? "Refreshing..." : "↻ Refresh"}
            </button>
          </div>
        </section>

        {/* ================= ALERTS ================= */}
        {success && (
          <div className="alert alert-success" role="status">
            <span className="alert-icon">✓</span>
            <div>
              <strong>Success</strong>
              <p>{success}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="alert alert-error" role="alert">
            <span className="alert-icon">!</span>
            <div>
              <strong>Something went wrong</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* ================= QUICK STATS ================= */}
        <section className="quick-stats">
          <div className="quick-card">
            <div className="quick-card-icon purple">#</div>
            <div>
              <span>Partner ID</span>
              <strong>{partner.id || "—"}</strong>
            </div>
          </div>

          <div className="quick-card">
            <div className="quick-card-icon green">%</div>
            <div>
              <span>Profile Completion</span>
              <strong>{completion}%</strong>
            </div>
          </div>

          <div className="quick-card">
            <div className="quick-card-icon yellow">DOC</div>
            <div>
              <span>Documents</span>
              <strong>
                {uploadedCount} / {DOCUMENT_FILE_KEYS.length}
              </strong>
            </div>
          </div>
        </section>

        <div className="profile-layout">
          {/* ================= SIDEBAR ================= */}
          <aside className="profile-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-profile">
                <div className="sidebar-avatar">{initial}</div>
                <h3>{companyTitle || "Partner"}</h3>
                <p>{designation}</p>
              </div>

              <div className="sidebar-divider" />

              <div className="sidebar-item">
                <span>Email</span>
                <strong>{partner.email || "Not added"}</strong>
              </div>

              <div className="sidebar-item">
                <span>Mobile</span>
                <strong>{partner.mobile || "Not added"}</strong>
              </div>

              <div className="sidebar-item">
                <span>Company</span>
                <strong>{companyTitle || "Not added"}</strong>
              </div>

              <div className="sidebar-item">
                <span>Location</span>
                <strong>{location || "Not added"}</strong>
              </div>
            </div>

            <div className="sidebar-card">
              <div className="strength-header">
                <h3>Profile Strength</h3>
                <strong>{completion}%</strong>
              </div>

              <div className="progress-track">
                <div className="progress-value" style={{ width: `${completion}%` }} />
              </div>

              <p className="strength-text">
                Complete your profile and company documents to improve your
                profile visibility.
              </p>
            </div>

            <div className="sidebar-card info-card">
              <div className="info-card-icon">✓</div>
              <div>
                <h4>Document Auto Save</h4>
                <p>
                  Selected documents are uploaded directly to the server and
                  stored in your company profile.
                </p>
              </div>
            </div>
          </aside>

          {/* ================= MAIN ================= */}
          <main className="profile-main">
            <section className="profile-section">
              <div className="section-head-row">
                <SectionTitle
                  title="Partner Information"
                  subtitle="Basic information associated with your partner account."
                />
                <button type="button" className="section-btn edit" onClick={() => openModal("partnerInfo")}>
                  ✎ Edit
                </button>
              </div>
              <div className="form-grid">{renderReadOnlyFields(PARTNER_INFO_FIELDS, partner)}</div>
            </section>

            <section className="profile-section">
              <div className="section-head-row">
                <SectionTitle title="Partner Address" subtitle="Registered address information." />
                <button type="button" className="section-btn edit" onClick={() => openModal("partnerAddress")}>
                  ✎ Edit
                </button>
              </div>
              <div className="form-grid">{renderReadOnlyFields(PARTNER_ADDRESS_FIELDS, partner)}</div>
            </section>

            <section className="profile-section">
              <div className="section-head-row">
                <SectionTitle
                  title="Company Details"
                  subtitle="Legal and business information of your company."
                />
                <button type="button" className="section-btn edit" onClick={() => openModal("companyDetails")}>
                  ✎ Edit
                </button>
              </div>
              <div className="form-grid">{renderReadOnlyFields(COMPANY_FIELDS, company)}</div>

              <div className="textarea-grid">
                <TextAreaField label="Company Description" value={company.companyDescription} disabled />
                <TextAreaField label="About Company" value={company.aboutCompany} disabled />
              </div>
            </section>

            {/* <section className="profile-section"> */}
              {/* <div className="section-head-row"> */}
                {/* <SectionTitle */}
                  {/* title="Company Address" */}
                  {/* subtitle="Official company address and location details." */}
                {/* /> */}
                {/* <button type="button" className="section-btn edit" onClick={() => openModal("companyAddress")}> */}
                  {/* ✎ Edit */}
                {/* </button> */}
              {/* </div> */}
              {/* <div className="form-grid">{renderReadOnlyFields(COMPANY_ADDRESS_FIELDS, company)}</div> */}
              {/* <div className="textarea-grid"> */}
                {/* {COMPANY_ADDRESS_TEXTAREAS.map(({ key, label }) => ( */}
                  {/* // <TextAreaField key={key} label={label} value={company[key]} disabled /> */}
                {/* // ))} */}
              {/* </div> 
            </section>  */}

            <section className="profile-section">
              <div className="section-head-row">
                <SectionTitle
                  title="Social Links"
                  subtitle="Social media profiles for your company."
                />
                <button type="button" className="section-btn edit" onClick={() => openModal("companySocial")}>
                  ✎ Edit
                </button>
              </div>
              <div className="form-grid">{renderReadOnlyFields(COMPANY_SOCIAL_FIELDS, company)}</div>
            </section>

            <section className="profile-section">
              <SectionTitle
                title="Company Documents"
                subtitle="Upload company documents. Files are saved directly to the database."
              />

              <div className="document-grid">
                {Object.entries(DOCUMENTS).map(([type, config]) => (
                  <DocumentCard
                    key={type}
                    type={type}
                    fileName={company[config.fileKey]}
                    uploading={uploadingType === type}
                    disabled={saving || Boolean(uploadingType)}
                    onUpload={uploadDocument}
                    onView={openDocument}
                  />
                ))}
              </div>

              <div className="document-note">
                <strong>Maximum file size: 10 MB</strong>
                <span>Documents are uploaded immediately when you select a file.</span>
              </div>
            </section>

            <section className="profile-section">
              <div className="section-head-row">
                <SectionTitle
                  title="Additional Information"
                  subtitle="Additional remarks related to your company profile."
                />
                <button type="button" className="section-btn edit" onClick={() => openModal("additional")}>
                  ✎ Edit
                </button>
              </div>

              <TextAreaField label="Remark" value={company.remark || partner.remark} disabled />
            </section>
          </main>
        </div>
      </div>

      <EditModal
        config={MODAL_CONFIG[modalSection]}
        draft={modalDraft}
        onChange={updateModalField}
        onCancel={closeModal}
        onSave={handleModalSave}
        saving={saving}
      />

      <PartnerFooter />
    </>
  );
}