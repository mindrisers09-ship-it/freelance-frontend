import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Plus, Search, Pencil, Trash2, X, Building2, RefreshCw, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import Swal from "sweetalert2";

// Update the port/host if your Spring Boot backend uses a different address.
const API_URL = "https://freelance.certedtechnologies.com/api/departments";
const initialForm = { departmentName: "", description: "", remark: "", status: "ACTIVE" };
const getDepartmentName = (d) => d?.departmentName ?? d?.department_name ?? "";
const errorText = (error, fallback) => {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  return data?.message || fallback;
};

export default function SkillCategories() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => { fetchDepartments(); }, []);

  async function fetchDepartments() {
    setLoading(true);
    setErrorMessage("");
    try {
      // GET /api/departments
      const response = await axios.get(API_URL);
      setDepartments(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Failed to fetch departments:", error);
      setErrorMessage(errorText(error, "Departments load nahi ho paaye. Backend URL/server check karein."));
    } finally { setLoading(false); }
  }

  function resetForm() { setForm(initialForm); setEditingId(null); }
  function openAddForm() { resetForm(); setShowForm(true); }
  function openEditForm(d) {
    setEditingId(d.id);
    setForm({ departmentName: getDepartmentName(d), description: d.description ?? "", remark: d.remark ?? "", status: d.status ?? "ACTIVE" });
    setShowForm(true);
  }
  function closeForm() { setShowForm(false); resetForm(); }
  function handleChange(e) { setForm((old) => ({ ...old, [e.target.name]: e.target.value })); }

  async function handleSubmit(e) {
    e.preventDefault();
    const name = form.departmentName.trim();
    if (!name) {
      await Swal.fire("Department name required", "Please enter a department name.", "warning");
      return;
    }
    const payload = { departmentName: name, description: form.description.trim(), remark: form.remark.trim(), status: form.status };
    setSaving(true);
    try {
      if (editingId !== null) {
        // PUT /api/departments/{id}
        await axios.put(`${API_URL}/${editingId}`, payload);
        await Swal.fire("Updated", "Department updated successfully.", "success");
      } else {
        // POST /api/departments
        await axios.post(API_URL, payload);
        await Swal.fire("Created", "Department added successfully.", "success");
      }
      closeForm();
      await fetchDepartments();
    } catch (error) {
      console.error("Failed to save department:", error);
      await Swal.fire("Unable to save", errorText(error, "Save failed. DepartmentRequest DTO field names check karein."), "error");
    } finally { setSaving(false); }
  }

  async function handleDelete(d) {
    const result = await Swal.fire({
      title: "Delete department?", text: `Are you sure you want to delete "${getDepartmentName(d)}"?`, icon: "warning",
      showCancelButton: true, confirmButtonText: "Yes, delete", cancelButtonText: "Cancel", confirmButtonColor: "#dc2626", reverseButtons: true,
    });
    if (!result.isConfirmed) return;
    setDeletingId(d.id);
    try {
      // DELETE /api/departments/{id}
      await axios.delete(`${API_URL}/${d.id}`);
      setDepartments((old) => old.filter((item) => item.id !== d.id));
      await Swal.fire("Deleted", "Department deleted successfully.", "success");
    } catch (error) {
      console.error("Failed to delete department:", error);
      await Swal.fire("Delete failed", errorText(error, "Department delete nahi ho paaya."), "error");
    } finally { setDeletingId(null); }
  }

  async function handleStatusFilter(value) {
    setStatusFilter(value);
    if (value === "ALL") { await fetchDepartments(); return; }
    setLoading(true); setErrorMessage("");
    try {
      // GET /api/departments/status/{status}
      const response = await axios.get(`${API_URL}/status/${value}`);
      setDepartments(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Failed to filter departments:", error);
      setErrorMessage(errorText(error, "Status-wise departments load nahi ho paaye."));
    } finally { setLoading(false); }
  }

  const filteredDepartments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return departments.filter((d) => [getDepartmentName(d), d.description ?? "", d.remark ?? "", d.status ?? ""]
      .some((value) => String(value).toLowerCase().includes(q)));
  }, [departments, search]);
  const activeCount = departments.filter((d) => d.status === "ACTIVE").length;
  const inactiveCount = departments.filter((d) => d.status === "INACTIVE").length;

  return (
    <div className="skill-categories-theme min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <style>{String.raw`
        
/* =========================================================
   CERTED DEPARTMENT MANAGEMENT
   Primary:   #0B2D6B
   Dark:      #26065C
   Secondary: #1E63E9
   Highlight: #FF8A00
========================================================= */

.skill-categories-theme {
  --certed-primary: #0B2D6B;
  --certed-deep: #26065C;
  --certed-accent: #1E63E9;
  --certed-highlight: #FF8A00;
  --certed-bg: #EEEEEE;
  --certed-tint: #F5F0FC;
  --certed-border: #E3D9F0;
  --certed-text: #24163D;
  --certed-muted: #766B88;
  --certed-danger: #C62D4A;

  min-height: 100vh;
  background: var(--certed-bg) !important;
  color: var(--certed-text);
  padding: 28px !important;
}

/* Main content width */
.skill-categories-theme > .mx-auto {
  width: 100%;
  max-width: 1450px !important;
  margin: 0 auto;
}

/* =========================================================
   HEADER
========================================================= */

.skill-categories-theme > .mx-auto > header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 22px;

  padding: 30px 32px;
  margin-bottom: 28px;

  border: 1px solid rgba(255,255,255,.15);
  border-radius: 22px;

  background: linear-gradient(
    120deg,
    #26065C 0%,
    #0B2D6B 55%,
    #1E63E9 100%
  ) !important;

  box-shadow: 0 12px 30px rgba(38, 6, 92, .20);
}

/* Header icon and title row */
.skill-categories-theme > .mx-auto > header > div:first-child {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
}

/* Prevent icon background from stretching */
.skill-categories-theme > .mx-auto > header > div:first-child > div:first-child {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 58px;
  width: 58px;
  height: 58px;
  padding: 0 !important;
  border-radius: 17px;
  background: var(--certed-highlight) !important;
  color: var(--certed-deep) !important;
}

.skill-categories-theme > .mx-auto > header > div:first-child > div:first-child svg {
  width: 29px;
  height: 29px;
}

/* Heading */
.skill-categories-theme > .mx-auto > header h1 {
  margin: 0;
  color: #FFFFFF !important;
  font-size: 28px;
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -.6px;
}

.skill-categories-theme > .mx-auto > header p {
  margin-top: 7px;
  color: rgba(255,255,255,.82) !important;
  font-size: 14px;
}

/* Header buttons */
.skill-categories-theme > .mx-auto > header > div:last-child {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.skill-categories-theme > .mx-auto > header button {
  min-height: 44px;
  padding: 11px 18px;
  border: 1px solid rgba(255,255,255,.45) !important;
  border-radius: 12px;
  background: rgba(255,255,255,.12) !important;
  color: #FFFFFF !important;
  font-weight: 650;
  transition: all .2s ease;
}

.skill-categories-theme > .mx-auto > header button:hover:not(:disabled) {
  background: rgba(255,255,255,.23) !important;
  transform: translateY(-2px);
}

.skill-categories-theme > .mx-auto > header button:last-child {
  background: var(--certed-highlight) !important;
  border-color: var(--certed-highlight) !important;
  color: var(--certed-deep) !important;
}

.skill-categories-theme > .mx-auto > header button:last-child:hover:not(:disabled) {
  background: #F0E88E !important;
}

/* =========================================================
   STATISTICS CARDS
========================================================= */

.skill-categories-theme section.grid {
  gap: 20px !important;
  margin-bottom: 26px;
}

.skill-categories-theme section.grid > div {
  min-height: 135px;
  padding: 23px !important;
  border: 1px solid var(--certed-border) !important;
  border-top: 4px solid var(--certed-primary) !important;
  border-radius: 17px;
  background: #FFFFFF !important;
  box-shadow: 0 5px 18px rgba(62,15,141,.06);
  transition: transform .22s ease, box-shadow .22s ease;
}

.skill-categories-theme section.grid > div:nth-child(2) {
  border-top-color: var(--certed-accent) !important;
}

.skill-categories-theme section.grid > div:nth-child(3) {
  border-top-color: var(--certed-highlight) !important;
}

.skill-categories-theme section.grid > div:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 26px rgba(62,15,141,.12);
}

.skill-categories-theme section.grid > div p {
  line-height: 1.5;
}

.skill-categories-theme section.grid > div p.text-3xl {
  margin-top: 13px;
  font-size: 32px;
  font-weight: 750;
  color: var(--certed-deep) !important;
}

.skill-categories-theme section.grid > div svg {
  width: 22px;
  height: 22px;
}

.skill-categories-theme .text-green-600 {
  color: var(--certed-primary) !important;
}

.skill-categories-theme .text-red-600 {
  color: var(--certed-danger) !important;
}

/* =========================================================
   SEARCH AND FILTER
========================================================= */

.skill-categories-theme section.mb-5 {
  padding: 19px !important;
  border: 1px solid var(--certed-border) !important;
  border-radius: 16px;
  background: #FFFFFF !important;
  box-shadow: 0 4px 15px rgba(62,15,141,.045);
}

.skill-categories-theme section.mb-5 > div {
  align-items: center;
  gap: 14px;
}

.skill-categories-theme section.mb-5 input,
.skill-categories-theme section.mb-5 select {
  min-height: 46px;
  border: 1px solid #DCD2EA !important;
  border-radius: 11px;
  background: #FFFFFF !important;
  color: var(--certed-text) !important;
  font-size: 14px;
  transition: border-color .2s, box-shadow .2s;
}

.skill-categories-theme section.mb-5 input:focus,
.skill-categories-theme section.mb-5 select:focus {
  border-color: var(--certed-accent) !important;
  box-shadow: 0 0 0 3px rgba(149,100,221,.14) !important;
  outline: none;
}

.skill-categories-theme input::placeholder,
.skill-categories-theme textarea::placeholder {
  color: #A49AB3;
}

/* =========================================================
   DEPARTMENT TABLE
========================================================= */

.skill-categories-theme section.overflow-hidden {
  border: 1px solid var(--certed-border) !important;
  border-top: 4px solid var(--certed-highlight) !important;
  border-radius: 18px;
  background: #FFFFFF !important;
  box-shadow: 0 7px 24px rgba(62,15,141,.07);
}

.skill-categories-theme section.overflow-hidden > div:first-child {
  padding: 21px 24px !important;
  border-bottom: 1px solid #EEE8F5 !important;
  background: #FFFFFF;
}

.skill-categories-theme section.overflow-hidden h2 {
  color: var(--certed-deep) !important;
  font-size: 19px;
  font-weight: 750;
}

.skill-categories-theme table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #FFFFFF;
}

.skill-categories-theme thead {
  background: var(--certed-primary) !important;
}

.skill-categories-theme thead th {
  padding: 16px 20px !important;
  background: var(--certed-primary) !important;
  color: #FFFFFF !important;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .7px;
  white-space: nowrap;
}

.skill-categories-theme tbody td {
  padding: 17px 20px !important;
  border-bottom: 1px solid #F0EBF6;
  color: #514663;
  font-size: 13px;
  vertical-align: middle;
}

.skill-categories-theme tbody tr {
  background: #FFFFFF;
  transition: background .2s ease;
}

.skill-categories-theme tbody tr:nth-child(even) {
  background: #FBF9FE;
}

.skill-categories-theme tbody tr:hover {
  background: #F2ECFB !important;
}

.skill-categories-theme tbody tr:last-child td {
  border-bottom: none;
}

/* Department name */
.skill-categories-theme tbody td:nth-child(2) {
  color: var(--certed-deep) !important;
  font-weight: 700;
}

/* Status badges */
.skill-categories-theme tbody span.rounded-full {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 80px;
  padding: 6px 12px !important;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: .3px;
}

.skill-categories-theme tbody span.bg-green-100 {
  background: #EDE6F8 !important;
  color: var(--certed-primary) !important;
}

.skill-categories-theme tbody span.bg-red-100 {
  background: #FCECEF !important;
  color: var(--certed-danger) !important;
}

/* =========================================================
   TABLE ACTION BUTTONS
========================================================= */

.skill-categories-theme tbody td:last-child > div {
  display: flex;
  justify-content: center;
  gap: 9px;
}

.skill-categories-theme tbody td:last-child button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0 !important;
  border: 1px solid transparent;
  border-radius: 10px;
  transition: all .2s ease;
}

.skill-categories-theme tbody td:last-child button:first-child {
  background: #F2ECFB !important;
  color: var(--certed-primary) !important;
}

.skill-categories-theme tbody td:last-child button:first-child:hover {
  background: var(--certed-primary) !important;
  color: #FFFFFF !important;
  transform: translateY(-2px);
}

.skill-categories-theme tbody td:last-child button:last-child {
  background: #FCECEF !important;
  color: var(--certed-danger) !important;
}

.skill-categories-theme tbody td:last-child button:last-child:hover:not(:disabled) {
  background: var(--certed-danger) !important;
  color: #FFFFFF !important;
  transform: translateY(-2px);
}

/* =========================================================
   ADD / EDIT MODAL
========================================================= */

.skill-categories-theme .fixed.inset-0 {
  background: rgba(26, 8, 54, .68) !important;
  backdrop-filter: blur(6px);
}

.skill-categories-theme [role="dialog"] {
  width: 100%;
  max-width: 570px;
  border: 1px solid rgba(255,255,255,.5);
  border-radius: 20px;
  background: #FFFFFF;
  box-shadow: 0 25px 70px rgba(20,0,60,.28);
}

.skill-categories-theme [role="dialog"] > div:first-child {
  padding: 23px 26px !important;
  background: linear-gradient(120deg, #26065C, #0B2D6B 65%, #1E63E9);
}

.skill-categories-theme [role="dialog"] h2 {
  color: #FFFFFF !important;
  font-size: 21px;
}

.skill-categories-theme [role="dialog"] > div:first-child p {
  color: rgba(255,255,255,.8) !important;
}

.skill-categories-theme [role="dialog"] > div:first-child button {
  border-radius: 10px;
  background: rgba(255,255,255,.15) !important;
  color: #FFFFFF !important;
}

.skill-categories-theme [role="dialog"] form {
  padding: 26px !important;
  background: #FBF9FE;
}

.skill-categories-theme [role="dialog"] label {
  color: var(--certed-deep) !important;
  font-weight: 650;
}

.skill-categories-theme [role="dialog"] input,
.skill-categories-theme [role="dialog"] textarea,
.skill-categories-theme [role="dialog"] select {
  width: 100%;
  border: 1px solid #DDD3EB !important;
  border-radius: 11px;
  background: #FFFFFF !important;
  color: var(--certed-text) !important;
  transition: border-color .2s, box-shadow .2s;
}

.skill-categories-theme [role="dialog"] input:focus,
.skill-categories-theme [role="dialog"] textarea:focus,
.skill-categories-theme [role="dialog"] select:focus {
  border-color: var(--certed-accent) !important;
  box-shadow: 0 0 0 3px rgba(149,100,221,.14);
  outline: none;
}

.skill-categories-theme [role="dialog"] form button[type="button"] {
  border: 1px solid #D8CDE8 !important;
  border-radius: 10px;
  background: #FFFFFF !important;
  color: var(--certed-primary) !important;
}

.skill-categories-theme [role="dialog"] form button[type="submit"] {
  border-radius: 10px;
  background: var(--certed-primary) !important;
  color: #FFFFFF !important;
  box-shadow: 0 5px 14px rgba(62,15,141,.2);
}

.skill-categories-theme [role="dialog"] form button[type="submit"]:hover:not(:disabled) {
  background: var(--certed-deep) !important;
}

/* =========================================================
   ERROR MESSAGE
========================================================= */

.skill-categories-theme .border-red-200 {
  border-color: #F3C5CE !important;
}

.skill-categories-theme .bg-red-50 {
  background: #FFF4F5 !important;
}

/* =========================================================
   SCROLLBAR AND FOCUS
========================================================= */

.skill-categories-theme .overflow-x-auto::-webkit-scrollbar {
  height: 7px;
}

.skill-categories-theme .overflow-x-auto::-webkit-scrollbar-track {
  background: #F1EAFB;
}

.skill-categories-theme .overflow-x-auto::-webkit-scrollbar-thumb {
  background: var(--certed-accent);
  border-radius: 10px;
}

.skill-categories-theme button:focus-visible,
.skill-categories-theme input:focus-visible,
.skill-categories-theme select:focus-visible,
.skill-categories-theme textarea:focus-visible {
  outline: 2px solid var(--certed-accent);
  outline-offset: 3px;
}

/* =========================================================
   SWEET ALERT
========================================================= */

.swal2-popup {
  border-radius: 18px !important;
  font-family: inherit !important;
}

.swal2-popup .swal2-title {
  color: var(--certed-deep, #26065C) !important;
}

.swal2-container .swal2-styled.swal2-confirm {
  background: #0B2D6B !important;
  border-radius: 9px !important;
}

.swal2-container .swal2-styled.swal2-cancel {
  background: #766B88 !important;
  border-radius: 9px !important;
}

/* =========================================================
   RESPONSIVE DESIGN
========================================================= */

@media (max-width: 768px) {
  .skill-categories-theme {
    padding: 16px !important;
  }

  .skill-categories-theme > .mx-auto > header {
    padding: 22px 19px;
    border-radius: 17px;
  }

  .skill-categories-theme > .mx-auto > header h1 {
    font-size: 22px;
  }

  .skill-categories-theme > .mx-auto > header > div:last-child {
    width: 100%;
  }

  .skill-categories-theme > .mx-auto > header > div:last-child button {
    flex: 1;
    justify-content: center;
  }

  .skill-categories-theme section.grid {
    gap: 13px !important;
  }

  .skill-categories-theme section.grid > div {
    min-height: 115px;
    padding: 18px !important;
  }

  .skill-categories-theme section.mb-5 {
    padding: 14px !important;
  }

  .skill-categories-theme section.mb-5 > div {
    flex-direction: column;
    align-items: stretch;
  }

  .skill-categories-theme section.mb-5 select {
    width: 100%;
  }

  .skill-categories-theme [role="dialog"] form {
    padding: 19px !important;
  }
}

@media (max-width: 480px) {
  .skill-categories-theme > .mx-auto > header > div:first-child {
    align-items: flex-start;
  }

  .skill-categories-theme > .mx-auto > header > div:first-child > div:first-child {
    flex-basis: 48px;
    width: 48px;
    height: 48px;
  }

  .skill-categories-theme > .mx-auto > header h1 {
    font-size: 19px;
  }

  .skill-categories-theme > .mx-auto > header > div:last-child {
    flex-direction: column;
  }

  .skill-categories-theme > .mx-auto > header > div:last-child button {
    width: 100%;
  }

  
}

/* FIX: Search and Status Filter Layout */

.skill-categories-theme section.mb-5 {
  width: 100%;
  box-sizing: border-box;
}

.skill-categories-theme section.mb-5 > div {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 14px !important;
  width: 100%;
}

.skill-categories-theme section.mb-5 > div > div.relative {
  position: relative;
  flex: 1 1 auto !important;
  min-width: 0;
  width: 100%;
}

.skill-categories-theme section.mb-5 > div > div.relative input {
  display: block;
  width: 100% !important;
  min-width: 0;
  height: 48px;
  box-sizing: border-box;
  padding-left: 42px !important;
}

.skill-categories-theme section.mb-5 > div > select {
  flex: 0 0 190px;
  width: 190px !important;
  min-width: 190px;
  height: 48px;
  box-sizing: border-box;
}

/* Mobile layout */
@media (max-width: 640px) {
  .skill-categories-theme section.mb-5 > div {
    flex-direction: column !important;
    align-items: stretch !important;
  }

  .skill-categories-theme section.mb-5 > div > div.relative,
  .skill-categories-theme section.mb-5 > div > div.relative input,
  .skill-categories-theme section.mb-5 > div > select {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100%;
    flex: 1 1 auto !important;
  }
}

/* =========================================
   SEARCH BAR – ICON ALIGNMENT FIX
========================================= */

.skill-categories-theme section.mb-5 > div {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 14px !important;
  width: 100%;
}

.skill-categories-theme section.mb-5 > div > div.relative {
  position: relative !important;
  display: flex !important;
  align-items: center !important;
  flex: 1 1 auto !important;
  width: auto !important;
  min-width: 0;
  height: 48px !important;
}

/* Search icon */
.skill-categories-theme section.mb-5 > div > div.relative > svg {
  position: absolute !important;
  left: 14px !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  width: 19px !important;
  height: 19px !important;
  z-index: 2;
  pointer-events: none;
  color: #766B88 !important;
}

/* Search input */
.skill-categories-theme section.mb-5 > div > div.relative > input {
  position: relative !important;
  display: block !important;
  width: 100% !important;
  height: 48px !important;
  min-height: 48px !important;
  margin: 0 !important;
  padding: 0 16px 0 44px !important;
  box-sizing: border-box !important;
  line-height: normal !important;
  border: 1px solid #DCD2EA !important;
  border-radius: 12px !important;
  background: #FFFFFF !important;
}

/* Status dropdown */
.skill-categories-theme section.mb-5 > div > select {
  flex: 0 0 190px !important;
  width: 190px !important;
  height: 48px !important;
  min-height: 48px !important;
  margin: 0 !important;
  box-sizing: border-box !important;
}

/* Mobile */
@media (max-width: 640px) {
  .skill-categories-theme section.mb-5 > div {
    flex-direction: column !important;
    align-items: stretch !important;
  }

  .skill-categories-theme section.mb-5 > div > div.relative {
    width: 100% !important;
    flex: none !important;
  }

  .skill-categories-theme section.mb-5 > div > select {
    width: 100% !important;
    flex: none !important;
  }
}
  /* =========================================
   DEPARTMENT MODAL - LAYOUT FIX
========================================= */

.skill-categories-theme .department-modal-overlay {
  position: fixed !important;
  inset: 0 !important;
  z-index: 9999 !important;

  width: 100vw !important;
  height: 100vh !important;
  height: 100dvh !important;

  display: flex !important;
  align-items: center !important;
  justify-content: center !important;

  padding: 24px !important;
  box-sizing: border-box !important;

  background: rgba(25, 10, 48, 0.58) !important;
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);

  overflow-y: auto !important;
}

/* Modal box */
.skill-categories-theme .department-modal {
  position: relative !important;

  width: 100% !important;
  max-width: 560px !important;

  max-height: calc(100dvh - 48px) !important;
  margin: auto !important;

  display: flex !important;
  flex-direction: column !important;

  background: #ffffff !important;
  border: 1px solid #e7def3 !important;
  border-radius: 20px !important;

  overflow: hidden !important;

  box-shadow: 0 25px 70px rgba(38, 6, 92, 0.30) !important;
}

/* Modal header */
.skill-categories-theme .department-modal > div:first-child {
  flex-shrink: 0;
  padding: 22px 26px !important;

  background: linear-gradient(
    120deg,
    #26065C,
    #0B2D6B 65%,
    #1E63E9
  ) !important;
}

/* Modal heading */
.skill-categories-theme .department-modal h2 {
  font-size: 22px !important;
  font-weight: 700 !important;
  color: #ffffff !important;
  margin: 0 !important;
}

.skill-categories-theme .department-modal > div:first-child p {
  color: rgba(255, 255, 255, 0.85) !important;
  font-size: 14px !important;
}

/* Close button */
.skill-categories-theme .department-modal > div:first-child button {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 10px !important;
  background: rgba(255, 255, 255, 0.15) !important;
  color: white !important;
}

/* Scrollable form */
.skill-categories-theme .department-modal form {
  padding: 26px !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 19px !important;

  overflow-y: auto !important;
  background: #ffffff !important;
}

/* Form labels */
.skill-categories-theme .department-modal form label {
  display: block !important;
  margin-bottom: 8px !important;

  color: #0B2D6B !important;
  font-size: 14px !important;
  font-weight: 650 !important;
}

/* Form inputs */
.skill-categories-theme .department-modal form input,
.skill-categories-theme .department-modal form textarea,
.skill-categories-theme .department-modal form select {
  display: block !important;
  width: 100% !important;
  box-sizing: border-box !important;

  padding: 12px 14px !important;

  border: 1px solid #d9cde9 !important;
  border-radius: 11px !important;

  background: #ffffff !important;
  color: #1f1537 !important;

  font-size: 14px !important;
  line-height: 1.5 !important;

  outline: none !important;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.skill-categories-theme .department-modal form input {
  height: 46px !important;
}

.skill-categories-theme .department-modal form textarea {
  min-height: 90px;
  resize: vertical;
}

.skill-categories-theme .department-modal form input:focus,
.skill-categories-theme .department-modal form textarea:focus,
.skill-categories-theme .department-modal form select:focus {
  border-color: #1E63E9 !important;
  box-shadow: 0 0 0 3px rgba(149, 100, 221, 0.15) !important;
}

/* Character count */
.skill-categories-theme .department-modal form .text-right {
  margin-top: 5px !important;
  color: #8b8492 !important;
  font-size: 12px !important;
}

/* Form action buttons */
.skill-categories-theme .department-modal form > div:last-child {
  display: flex !important;
  flex-direction: row !important;
  justify-content: flex-end !important;
  align-items: center !important;
  gap: 12px !important;

  padding-top: 20px !important;
  margin-top: 2px !important;
}

.skill-categories-theme .department-modal form button {
  min-height: 42px;
  padding: 10px 20px !important;
  border-radius: 10px !important;
  font-size: 14px !important;
  font-weight: 600 !important;
}

.skill-categories-theme .department-modal form button[type="button"] {
  background: #ffffff !important;
  color: #0B2D6B !important;
  border: 1px solid #d9cde9 !important;
}

.skill-categories-theme .department-modal form button[type="submit"] {
  background: #0B2D6B !important;
  color: #ffffff !important;
  border: 1px solid #0B2D6B !important;
}

.skill-categories-theme .department-modal form button[type="submit"]:hover {
  background: #26065C !important;
}

/* Mobile layout */
@media (max-width: 600px) {
  .skill-categories-theme .department-modal-overlay {
    padding: 12px !important;
  }

  .skill-categories-theme .department-modal {
    max-height: calc(100dvh - 24px) !important;
    border-radius: 16px !important;
  }

  .skill-categories-theme .department-modal > div:first-child {
    padding: 18px !important;
  }

  .skill-categories-theme .department-modal form {
    padding: 20px !important;
    gap: 16px !important;
  }

  .skill-categories-theme .department-modal form > div:last-child {
    flex-direction: column-reverse !important;
  }

  .skill-categories-theme .department-modal form > div:last-child button {
    width: 100% !important;
  }
}

      `}</style>
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-purple-100 p-3 text-purple-700"><Building2 size={27} /></div>
            <div><h1 className="text-2xl font-bold tracking-tight text-gray-900">Department Management</h1><p className="mt-1 text-sm text-gray-500">Create, view, update, and manage departments.</p></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={fetchDepartments} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-100 disabled:opacity-60"><RefreshCw size={17} className={loading ? "animate-spin" : ""} />Refresh</button>
            <button type="button" onClick={openAddForm} className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-purple-800"><Plus size={18} />Add Department</button>
          </div>
        </header>

        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-gray-500">Total Departments</p><Building2 size={19} className="text-purple-600" /></div><p className="mt-3 text-3xl font-bold text-gray-900">{departments.length}</p></div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-gray-500">Active Departments</p><CheckCircle2 size={19} className="text-green-600" /></div><p className="mt-3 text-3xl font-bold text-green-600">{activeCount}</p></div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-gray-500">Inactive Departments</p><XCircle size={19} className="text-red-500" /></div><p className="mt-3 text-3xl font-bold text-red-600">{inactiveCount}</p></div>
        </section>

        <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"><div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1"><Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, description, remark, or status..." className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100" /></div>
          <select value={statusFilter} onChange={(e) => handleStatusFilter(e.target.value)} className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100" aria-label="Filter departments by status"><option value="ALL">All statuses</option><option value="ACTIVE">Active only</option><option value="INACTIVE">Inactive only</option></select>
        </div></section>

        {errorMessage && <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"><AlertCircle size={19} className="mt-0.5 shrink-0" /><div className="flex-1"><p className="font-semibold">Could not load departments</p><p className="mt-1">{errorMessage}</p></div><button type="button" onClick={fetchDepartments} className="shrink-0 font-semibold underline">Retry</button></div>}

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4"><div><h2 className="font-semibold text-gray-900">Departments</h2><p className="mt-1 text-xs text-gray-500">Showing {filteredDepartments.length} of {departments.length} departments</p></div></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500"><tr><th className="px-5 py-4 font-semibold">ID</th><th className="px-5 py-4 font-semibold">Department Name</th><th className="px-5 py-4 font-semibold">Description</th><th className="px-5 py-4 font-semibold">Remark</th><th className="px-5 py-4 font-semibold">Status</th><th className="px-5 py-4 text-center font-semibold">Actions</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? <tr><td colSpan={6} className="px-5 py-12 text-center text-gray-500"><span className="inline-flex items-center gap-2"><RefreshCw size={17} className="animate-spin" />Loading departments...</span></td></tr>
                : filteredDepartments.length === 0 ? <tr><td colSpan={6} className="px-5 py-12 text-center"><Building2 size={30} className="mx-auto mb-2 text-gray-300" /><p className="font-medium text-gray-700">No departments found</p><p className="mt-1 text-xs text-gray-500">Try changing your search or add a new department.</p></td></tr>
                : filteredDepartments.map((d) => <tr key={d.id} className="transition hover:bg-purple-50/40">
                  <td className="px-5 py-4 font-medium text-gray-500">{d.id}</td><td className="px-5 py-4 font-semibold text-gray-900">{getDepartmentName(d) || "—"}</td><td className="max-w-xs px-5 py-4 text-gray-600"><span className="line-clamp-2">{d.description || "—"}</span></td><td className="max-w-xs px-5 py-4 text-gray-600"><span className="line-clamp-2">{d.remark || "—"}</span></td>
                  <td className="px-5 py-4"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${d.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{d.status || "UNKNOWN"}</span></td>
                  <td className="px-5 py-4"><div className="flex justify-center gap-2"><button type="button" onClick={() => openEditForm(d)} title="Edit department" aria-label={`Edit ${getDepartmentName(d)}`} className="rounded-lg bg-blue-50 p-2.5 text-blue-700 hover:bg-blue-100"><Pencil size={16} /></button><button type="button" onClick={() => handleDelete(d)} disabled={deletingId === d.id} title="Delete department" aria-label={`Delete ${getDepartmentName(d)}`} className="rounded-lg bg-red-50 p-2.5 text-red-600 hover:bg-red-100 disabled:opacity-50">{deletingId === d.id ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}</button></div></td>
                </tr>)}
            </tbody>
          </table></div>
        </section>

        {showForm && <div className="department-modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget && !saving) closeForm(); }}>
          <div
  role="dialog"
  aria-modal="true"
  aria-labelledby="department-form-title"
  className="department-modal"
>
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5"><div><h2 id="department-form-title" className="text-xl font-bold text-gray-900">{editingId !== null ? "Edit Department" : "Add Department"}</h2><p className="mt-1 text-sm text-gray-500">Fill in the department information below.</p></div><button type="button" onClick={closeForm} disabled={saving} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50" aria-label="Close form"><X size={20} /></button></div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div><label htmlFor="departmentName" className="mb-1.5 block text-sm font-semibold text-gray-700">Department Name <span className="text-red-500">*</span></label><input id="departmentName" name="departmentName" type="text" value={form.departmentName} onChange={handleChange} maxLength={100} required autoFocus placeholder="e.g. Human Resources" className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100" /><p className="mt-1 text-right text-xs text-gray-400">{form.departmentName.length}/100</p></div>
              <div><label htmlFor="description" className="mb-1.5 block text-sm font-semibold text-gray-700">Description</label><textarea id="description" name="description" value={form.description} onChange={handleChange} maxLength={255} rows={3} placeholder="Describe this department" className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100" /></div>
              <div><label htmlFor="remark" className="mb-1.5 block text-sm font-semibold text-gray-700">Remark</label><textarea id="remark" name="remark" value={form.remark} onChange={handleChange} maxLength={255} rows={2} placeholder="Optional remark" className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100" /></div>
              <div><label htmlFor="status" className="mb-1.5 block text-sm font-semibold text-gray-700">Status</label><select id="status" name="status" value={form.status} onChange={handleChange} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"><option value="ACTIVE">ACTIVE</option><option value="INACTIVE">INACTIVE</option></select></div>
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end"><button type="button" onClick={closeForm} disabled={saving} className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50">Cancel</button><button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60">{saving && <RefreshCw size={16} className="animate-spin" />}{saving ? "Saving..." : editingId !== null ? "Update Department" : "Save Department"}</button></div>
            </form>
          </div>
        </div>}
      </div>
    </div>
  );
}