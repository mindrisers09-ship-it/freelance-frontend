import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Save,
    Building2,
    User,
    MapPin,
    Loader2,
    Lock
} from "lucide-react";

import {
    getPartnerById,
    updatePartner
} from "../services/PartnerService";

import "./PartnerEdit.css";

const PartnerEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        companyName: "",
        companyType: "",
        website: "",
        gst: "",
        pan: "",
        name: "",
        designation: "",
        mobile: "",
        email: "",
        state: "",
        city: "",
        address: "",
        pincode: "",
        remark: ""
    });

    const [status, setStatus] = useState("PENDING");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const isApproved = status === "APPROVED";

    // Load partner details
    useEffect(() => {
        const loadPartner = async () => {
            try {
                setLoading(true);

                const response = await getPartnerById(id);
                const partner = response.data;

                setStatus(
                    String(partner.status || "PENDING").toUpperCase()
                );

                setFormData({
                    companyName: partner.companyName || "",
                    companyType: partner.companyType || "",
                    website: partner.website || "",
                    gst: partner.gst || "",
                    pan: partner.pan || "",
                    name: partner.name || "",
                    designation: partner.designation || "",
                    mobile: partner.mobile || "",
                    email: partner.email || "",
                    state: partner.state || "",
                    city: partner.city || "",
                    address: partner.address || "",
                    pincode: partner.pincode || "",
                    remark: partner.remark || ""
                });

            } catch (err) {
                console.error("Partner loading error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load partner details."
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadPartner();
        }
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Save partner
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isApproved) {
            alert("Approved partners cannot be edited.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            await updatePartner(id, formData);

            alert("Partner details updated successfully.");

            navigate(-1);

        } catch (err) {
            console.error("Partner update error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to update partner details."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="partner-edit-loading">
                <Loader2 className="partner-edit-spinner" />
                <p>Loading partner details...</p>
            </div>
        );
    }

    if (error && !formData.companyName && !formData.name) {
        return (
            <div className="partner-edit-page">
                <div className="partner-edit-error">
                    {error}
                    <button onClick={() => navigate(-1)}>
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const renderField = (label, name, placeholder = "") => (
        <div className="partner-edit-field" key={name}>
            <label htmlFor={name}>{label}</label>

            <input
                id={name}
                type="text"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder || `Enter ${label.toLowerCase()}`}
                disabled={isApproved}
            />
        </div>
    );

    return (
        <div className="partner-edit-page">

            {/* Header */}
            <div className="partner-edit-header">

                <button
                    type="button"
                    className="partner-edit-back"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div>
                    <h1>Edit Partner</h1>
                    <p>Update partner company and contact information</p>
                </div>

                <span className={`partner-edit-status ${status.toLowerCase()}`}>
                    {status}
                </span>
            </div>

            {isApproved && (
                <div className="partner-edit-notice">
                    <Lock size={18} />
                    <span>
                        This partner is APPROVED. Details are available
                        for viewing only and cannot be edited.
                    </span>
                </div>
            )}

            {error && (
                <div className="partner-edit-error">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                {/* Company Details */}
                <section className="partner-edit-card">

                    <div className="partner-edit-section-title">
                        <Building2 size={21} />
                        <div>
                            <h2>Company Information</h2>
                            <p>Basic details about the registered company</p>
                        </div>
                    </div>

                    <div className="partner-edit-grid">

                        {renderField("Company Name", "companyName")}

                        {renderField("Company Type", "companyType")}

                        {renderField("Website", "website")}

                        {renderField("GST Number", "gst")}

                        {renderField("PAN Number", "pan")}

                    </div>
                </section>

                {/* Contact Details */}
                <section className="partner-edit-card">

                    <div className="partner-edit-section-title">
                        <User size={21} />
                        <div>
                            <h2>Contact Information</h2>
                            <p>Authorized company representative details</p>
                        </div>
                    </div>

                    <div className="partner-edit-grid">

                        {renderField("Contact Person", "name")}

                        {renderField("Designation", "designation")}

                        {renderField("Mobile Number", "mobile")}

                        {renderField("Email Address", "email")}

                    </div>
                </section>

                {/* Address Details */}
                <section className="partner-edit-card">

                    <div className="partner-edit-section-title">
                        <MapPin size={21} />
                        <div>
                            <h2>Address Information</h2>
                            <p>Registered company address</p>
                        </div>
                    </div>

                    <div className="partner-edit-grid">

                        {renderField("State", "state")}

                        {renderField("City", "city")}

                        {renderField("Pincode", "pincode")}

                        <div className="partner-edit-field full-width">
                            <label htmlFor="address">Full Address</label>

                            <textarea
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter complete address"
                                disabled={isApproved}
                                rows={3}
                            />
                        </div>

                        <div className="partner-edit-field full-width">
                            <label htmlFor="remark">Admin Remark</label>

                            <textarea
                                id="remark"
                                name="remark"
                                value={formData.remark}
                                onChange={handleChange}
                                placeholder="Enter remarks"
                                disabled={isApproved}
                                rows={3}
                            />
                        </div>

                    </div>
                </section>

                {/* Actions */}
                <div className="partner-edit-actions">

                    <button
                        type="button"
                        className="partner-edit-cancel"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>

                    {!isApproved && (
                        <button
                            type="submit"
                            className="partner-edit-save"
                            disabled={saving}
                        >
                            {saving ? (
                                <>
                                    <Loader2 className="partner-edit-spinner" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    )}

                </div>

            </form>
        </div>
    );
};

export default PartnerEdit;