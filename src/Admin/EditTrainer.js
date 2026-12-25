
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Save,
    UserRound,
    Plus,
    Trash2,
    BriefcaseBusiness,
    GraduationCap
} from "lucide-react";

import {
    getTrainerById,
    updateTrainer
} from "../services/trainerService";

import "./admin.css";

const INITIAL_FORM = {
    name: "",
    age: "",
    phone: "",
    secondaryPhone: "",
    email: "",
    secondaryEmail: "",
    experience: "",
    city: "",
    state: "",
    pincode: "",
    skills: "",
    professionalType: "",
    subjects: "",
    classes: "",
    education: "",
    board: "",
    teachingMode: "",
    examSpecialization: "",
    professionalSummary: "",
    experienceDetails: [
        {
            role: "",
            company: "",
            duration: "",
            description: ""
        }
    ],
    educationDetails: [
        {
            degree: "",
            institution: "",
            year: ""
        }
    ],
    rate: "",
    source: "",
    status: "PENDING",
    remark: ""
};

const EDITABLE_FIELDS = [
    "name",
    "age",
    "phone",
    "secondaryPhone",
    "email",
    "secondaryEmail",
    "experience",
    "city",
    "state",
    "pincode",
    "skills",
    "professionalType",
    "subjects",
    "classes",
    "education",
    "board",
    "teachingMode",
    "examSpecialization",
    "professionalSummary",
    "rate",
    "source",
    "status",
    "remark"
];

const EMPTY_EXPERIENCE = {
    role: "",
    company: "",
    duration: "",
    description: ""
};

const EMPTY_EDUCATION = {
    degree: "",
    institution: "",
    year: ""
};

// Parse JSON data received from backend.
const parseDetails = (value, defaultItem) => {
    if (!value) {
        return [{ ...defaultItem }];
    }

    try {
        const parsed =
            typeof value === "string"
                ? JSON.parse(value)
                : value;

        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map((item) => ({
                ...defaultItem,
                ...item
            }));
        }

        return [{ ...defaultItem }];
    } catch (error) {
        console.error("Unable to parse trainer details:", error);
        return [{ ...defaultItem }];
    }
};

// Support different API response structures.
const getTrainerData = (response) => {
    const data = response?.data ?? response;
    return data?.trainer ?? data;
};

function EditTrainer() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState(INITIAL_FORM);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // ==========================================
    // LOAD TRAINER DETAILS
    // ==========================================

    useEffect(() => {
        let active = true;

        const loadTrainer = async () => {
            try {
                setLoading(true);

                const response = await getTrainerById(id);
                const trainer = getTrainerData(response);

                if (!trainer) {
                    throw new Error("Trainer details not found.");
                }

                if (!active) return;

                const loadedData = { ...INITIAL_FORM };

                EDITABLE_FIELDS.forEach((field) => {
                    loadedData[field] = trainer[field] ?? "";
                });

                loadedData.status = trainer.status || "PENDING";

                loadedData.experienceDetails = parseDetails(
                    trainer.experienceDetails,
                    EMPTY_EXPERIENCE
                );

                loadedData.educationDetails = parseDetails(
                    trainer.educationDetails,
                    EMPTY_EDUCATION
                );

                setFormData(loadedData);
            } catch (error) {
                console.error("Failed to load trainer:", error);

                if (active) {
                    alert(
                        error.response?.data?.message ||
                        error.message ||
                        "Unable to load trainer details."
                    );

                    navigate("/admin/trainer-list");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadTrainer();

        return () => {
            active = false;
        };
    }, [id, navigate]);

    // ==========================================
    // BASIC FIELD CHANGE
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // ==========================================
    // EXPERIENCE DETAILS
    // ==========================================

    const handleExperienceChange = (index, field, value) => {
        setFormData((prev) => {
            const updated = [...prev.experienceDetails];

            updated[index] = {
                ...updated[index],
                [field]: value
            };

            return {
                ...prev,
                experienceDetails: updated
            };
        });
    };

    const addExperience = () => {
        setFormData((prev) => ({
            ...prev,
            experienceDetails: [
                ...prev.experienceDetails,
                { ...EMPTY_EXPERIENCE }
            ]
        }));
    };

    const removeExperience = (index) => {
        setFormData((prev) => ({
            ...prev,
            experienceDetails: prev.experienceDetails.filter(
                (_, i) => i !== index
            )
        }));
    };

    // ==========================================
    // EDUCATION DETAILS
    // ==========================================

    const handleEducationChange = (index, field, value) => {
        setFormData((prev) => {
            const updated = [...prev.educationDetails];

            updated[index] = {
                ...updated[index],
                [field]: value
            };

            return {
                ...prev,
                educationDetails: updated
            };
        });
    };

    const addEducation = () => {
        setFormData((prev) => ({
            ...prev,
            educationDetails: [
                ...prev.educationDetails,
                { ...EMPTY_EDUCATION }
            ]
        }));
    };

    const removeEducation = (index) => {
        setFormData((prev) => ({
            ...prev,
            educationDetails: prev.educationDetails.filter(
                (_, i) => i !== index
            )
        }));
    };

    // ==========================================
    // VALIDATION
    // ==========================================

    const validateForm = () => {
        const numericFields = [
            { name: "Age", value: formData.age },
            { name: "Experience", value: formData.experience },
            { name: "Rate", value: formData.rate }
        ];

        for (const field of numericFields) {
            if (field.value === "") continue;

            const number = Number(field.value);

            if (!Number.isFinite(number) || number < 0) {
                alert(`${field.name} must be a valid non-negative number.`);
                return false;
            }
        }

        if (!formData.name.trim()) {
            alert("Please enter the trainer's name.");
            return false;
        }

        if (!formData.email.trim()) {
            alert("Please enter the trainer's email.");
            return false;
        }

        return true;
    };

    // ==========================================
    // SAVE TRAINER
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setSaving(true);

            const payload = {
                ...formData,

                age:
                    formData.age === ""
                        ? null
                        : Number(formData.age),

                experience:
                    formData.experience === ""
                        ? null
                        : Number(formData.experience),

                rate:
                    formData.rate === ""
                        ? null
                        : Number(formData.rate),

                // Backend receives JSON strings.
                experienceDetails: JSON.stringify(
                    formData.experienceDetails.filter((item) =>
                        Object.values(item).some(
                            (value) => String(value ?? "").trim() !== ""
                        )
                    )
                ),

                educationDetails: JSON.stringify(
                    formData.educationDetails.filter((item) =>
                        Object.values(item).some(
                            (value) => String(value ?? "").trim() !== ""
                        )
                    )
                )
            };

            await updateTrainer(id, payload);

            alert("Trainer updated successfully!");

            navigate("/admin/trainer-list");
        } catch (error) {
            console.error("Update trainer error:", error);
            console.error("Backend response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Failed to update trainer."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        navigate("/admin/trainer-list");
    };

    // ==========================================
    // BASIC FORM FIELDS
    // ==========================================

    const fields = [
        {
            name: "name",
            label: "Full Name",
            type: "text",
            required: true
        },
        {
            name: "age",
            label: "Age",
            type: "number"
        },
        {
            name: "phone",
            label: "Phone",
            type: "tel"
        },
        {
            name: "secondaryPhone",
            label: "Secondary Phone",
            type: "tel"
        },
        {
            name: "email",
            label: "Email",
            type: "email",
            required: true
        },
        {
            name: "secondaryEmail",
            label: "Secondary Email",
            type: "email"
        },
        {
            name: "experience",
            label: "Experience (Years)",
            type: "number"
        },
        {
            name: "city",
            label: "City",
            type: "text"
        },
        {
            name: "state",
            label: "State",
            type: "text"
        },
        {
            name: "pincode",
            label: "Pincode",
            type: "text"
        },
        {
            name: "skills",
            label: "Skills (comma separated)",
            type: "text"
        },
        {
            name: "professionalType",
            label: "Professional Type",
            type: "text"
        },
        {
            name: "subjects",
            label: "Subjects (comma separated)",
            type: "text"
        },
        {
            name: "classes",
            label: "Classes (comma separated)",
            type: "text"
        },
        {
            name: "education",
            label: "Education",
            type: "text"
        },
        {
            name: "board",
            label: "Education Board",
            type: "text"
        },
        {
            name: "teachingMode",
            label: "Teaching Mode",
            type: "text"
        },
        {
            name: "examSpecialization",
            label: "Exam Specialization",
            type: "text"
        },
        {
            name: "rate",
            label: "Rate Per Day (₹)",
            type: "number"
        },
        {
            name: "source",
            label: "Source",
            type: "text"
        }
    ];

    // ==========================================
    // LOADING SCREEN
    // ==========================================

    if (loading) {
        return (
            <div className="edit-trainer-page">
                <div className="edit-trainer-card">
                    Loading trainer details...
                </div>
            </div>
        );
    }

    // ==========================================
    // MAIN UI
    // ==========================================

    return (
        <div className="edit-trainer-page">

            {/* HEADER */}
            <div className="edit-trainer-header">
                <div className="edit-trainer-header-left">
                    <div className="edit-trainer-title-icon">
                        <UserRound size={22} />
                    </div>

                    <div>
                        <h1>Edit Trainer</h1>
                        <p>
                            Update trainer information and professional details
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className="edit-trainer-cancel-btn"
                    onClick={handleCancel}
                >
                    <ArrowLeft size={17} />
                    Back to Trainer List
                </button>
            </div>

            {/* FORM */}
            <form
                className="edit-trainer-card"
                onSubmit={handleSubmit}
            >

                <div className="edit-trainer-card-title">
                    <h3>Trainer Information</h3>
                    <span>Trainer ID: {id}</span>
                </div>

                {/* BASIC INFORMATION */}
                <div className="edit-trainer-grid">
                    {fields.map((field) => (
                        <div
                            className="edit-trainer-field"
                            key={field.name}
                        >
                            <label htmlFor={field.name}>
                                {field.label}
                                {field.required && " *"}
                            </label>

                            <input
                                id={field.name}
                                type={field.type}
                                name={field.name}
                                required={field.required}
                                min={
                                    field.type === "number"
                                        ? "0"
                                        : undefined
                                }
                                step={
                                    field.name === "rate"
                                        ? "any"
                                        : "1"
                                }
                                value={formData[field.name] ?? ""}
                                onChange={handleChange}
                            />
                        </div>
                    ))}
                </div>

                {/* PROFESSIONAL SUMMARY */}
                <div className="edit-trainer-full-section">
                    <div className="edit-trainer-field">
                        <label htmlFor="professionalSummary">
                            Professional Summary
                        </label>

                        <textarea
                            id="professionalSummary"
                            name="professionalSummary"
                            rows={4}
                            value={formData.professionalSummary}
                            onChange={handleChange}
                            placeholder="Enter professional summary..."
                        />
                    </div>
                </div>

                {/* EXPERIENCE DETAILS */}
                <div className="edit-trainer-section">

                    <div className="edit-trainer-section-header">
                        <div className="edit-trainer-section-title">
                            <BriefcaseBusiness size={20} />
                            <div>
                                <h3>Experience Details</h3>
                                <p>Add the trainer's previous work experience</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="edit-trainer-add-btn"
                            onClick={addExperience}
                        >
                            <Plus size={16} />
                            Add Experience
                        </button>
                    </div>

                    {formData.experienceDetails.map((item, index) => (
                        <div
                            className="edit-trainer-detail-card"
                            key={index}
                        >
                            <div className="edit-trainer-detail-heading">
                                <h4>Experience {index + 1}</h4>

                                {formData.experienceDetails.length > 1 && (
                                    <button
                                        type="button"
                                        className="edit-trainer-remove-btn"
                                        onClick={() => removeExperience(index)}
                                    >
                                        <Trash2 size={15} />
                                        Remove
                                    </button>
                                )}
                            </div>

                            <div className="edit-trainer-grid">

                                <div className="edit-trainer-field">
                                    <label>Job Role</label>
                                    <input
                                        type="text"
                                        value={item.role || ""}
                                        onChange={(e) =>
                                            handleExperienceChange(
                                                index,
                                                "role",
                                                e.target.value
                                            )
                                        }
                                        placeholder="e.g. Mathematics Teacher"
                                    />
                                </div>

                                <div className="edit-trainer-field">
                                    <label>Company / Institution</label>
                                    <input
                                        type="text"
                                        value={item.company || ""}
                                        onChange={(e) =>
                                            handleExperienceChange(
                                                index,
                                                "company",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter company name"
                                    />
                                </div>

                                <div className="edit-trainer-field">
                                    <label>Duration</label>
                                    <input
                                        type="text"
                                        value={item.duration || ""}
                                        onChange={(e) =>
                                            handleExperienceChange(
                                                index,
                                                "duration",
                                                e.target.value
                                            )
                                        }
                                        placeholder="e.g. 2022 - 2025"
                                    />
                                </div>

                                <div className="edit-trainer-field">
                                    <label>Description</label>
                                    <textarea
                                        rows={3}
                                        value={item.description || ""}
                                        onChange={(e) =>
                                            handleExperienceChange(
                                                index,
                                                "description",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Describe responsibilities and work..."
                                    />
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

                {/* EDUCATION DETAILS */}
                <div className="edit-trainer-section">

                    <div className="edit-trainer-section-header">
                        <div className="edit-trainer-section-title">
                            <GraduationCap size={22} />
                            <div>
                                <h3>Education Details</h3>
                                <p>Add the trainer's educational qualifications</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="edit-trainer-add-btn"
                            onClick={addEducation}
                        >
                            <Plus size={16} />
                            Add Education
                        </button>
                    </div>

                    {formData.educationDetails.map((item, index) => (
                        <div
                            className="edit-trainer-detail-card"
                            key={index}
                        >
                            <div className="edit-trainer-detail-heading">
                                <h4>Education {index + 1}</h4>

                                {formData.educationDetails.length > 1 && (
                                    <button
                                        type="button"
                                        className="edit-trainer-remove-btn"
                                        onClick={() => removeEducation(index)}
                                    >
                                        <Trash2 size={15} />
                                        Remove
                                    </button>
                                )}
                            </div>

                            <div className="edit-trainer-grid">

                                <div className="edit-trainer-field">
                                    <label>Degree / Qualification</label>
                                    <input
                                        type="text"
                                        value={item.degree || ""}
                                        onChange={(e) =>
                                            handleEducationChange(
                                                index,
                                                "degree",
                                                e.target.value
                                            )
                                        }
                                        placeholder="e.g. B.Ed, M.Sc, B.Tech"
                                    />
                                </div>

                                <div className="edit-trainer-field">
                                    <label>Institution / University</label>
                                    <input
                                        type="text"
                                        value={item.institution || ""}
                                        onChange={(e) =>
                                            handleEducationChange(
                                                index,
                                                "institution",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter institution name"
                                    />
                                </div>

                                <div className="edit-trainer-field">
                                    <label>Passing Year</label>
                                    <input
                                        type="text"
                                        value={item.year || ""}
                                        onChange={(e) =>
                                            handleEducationChange(
                                                index,
                                                "year",
                                                e.target.value
                                            )
                                        }
                                        placeholder="e.g. 2024"
                                    />
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

                {/* STATUS AND REMARKS */}
                <div className="edit-trainer-grid edit-trainer-bottom-grid">

                    <div className="edit-trainer-field">
                        <label htmlFor="status">Status</label>

                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="PENDING">Pending</option>
                            <option value="APPROVED">Approved</option>
                            <option value="REJECTED">Rejected</option>
                            <option value="INACTIVE">Inactive</option>
                            <option value="BLOCKED">Blocked</option>
                        </select>
                    </div>

                    <div className="edit-trainer-field">
                        <label htmlFor="remark">Admin Remark</label>

                        <textarea
                            id="remark"
                            name="remark"
                            rows={4}
                            value={formData.remark}
                            onChange={handleChange}
                            placeholder="Enter admin remarks..."
                        />
                    </div>

                </div>

                {/* ACTION BUTTONS */}
                <div className="edit-trainer-actions">
                    <button
                        type="button"
                        className="edit-trainer-cancel-btn"
                        onClick={handleCancel}
                        disabled={saving}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="edit-trainer-save-btn"
                        disabled={saving}
                    >
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>

            </form>
        </div>
    );
}

export default EditTrainer;
