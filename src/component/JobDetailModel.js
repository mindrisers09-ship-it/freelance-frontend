
import React, { useEffect, useState } from "react";
import {
    X,
    MapPin,
    BriefcaseBusiness,
    Users,
    Clock3,
    CalendarDays,
    IndianRupee,
    Building2,
    Mail,
    Phone,
    Globe,
    UserRound,
    FileText,
    CheckCircle2,
    AlertCircle,
    Loader2,
} from "lucide-react";

const APPLICATION_API = "https://freelance.certedtechnologies.com/api/job-applications";

const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return "Not specified";
    }

    return parsed.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

const formatEmploymentType = (type) => {
    if (!type) return "Not specified";

    return String(type)
        .replace(/_/g, " ")
        .trim();
};

const formatSalary = (min, max) => {
    const minimum = Number(min);
    const maximum = Number(max);

    const formatAmount = (amount) => {
        if (!Number.isFinite(amount) || amount <= 0) return "";

        if (amount >= 100000) {
            return `₹${(amount / 100000)
                .toFixed(1)
                .replace(".0", "")} LPA`;
        }

        return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
    };

    if (minimum > 0 && maximum > 0) {
        return `${formatAmount(minimum)} – ${formatAmount(maximum)}`;
    }

    if (minimum > 0) return `From ${formatAmount(minimum)}`;
    if (maximum > 0) return `Up to ${formatAmount(maximum)}`;

    return "Salary not disclosed";
};

const getSkills = (skills) => {
    if (!skills) return [];

    if (Array.isArray(skills)) {
        return skills
            .flatMap((item) => String(item).split(","))
            .map((item) => item.trim())
            .filter(Boolean);
    }

    return String(skills)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
};

// Get logged-in trainer ID
const getTrainerId = () => {
    try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        return (
            user.trainerId ||
            user.trainer?.id ||
            localStorage.getItem("trainerId") ||
            null
        );
    } catch (error) {
        return localStorage.getItem("trainerId") || null;
    }
};

const isTrainerLoggedIn = () => {
    try {
        const user = JSON.parse(
            localStorage.getItem("user") || "{}"
        );

        const role = String(user.role || "")
            .trim()
            .toUpperCase()
            .replace("ROLE_", "");

        return (
            Boolean(localStorage.getItem("token")) &&
            role === "TRAINER" &&
            Boolean(getTrainerId())
        );
    } catch {
        return false;
    }
};

const JobDetailModal = ({ job, onClose }) => {
    const [applying, setApplying] = useState(false);
    const [checkingApplication, setCheckingApplication] = useState(false);
    const [alreadyApplied, setAlreadyApplied] = useState(false);
    const [applicationMessage, setApplicationMessage] = useState("");
    const [applicationError, setApplicationError] = useState("");

    const [trainerId] = useState(getTrainerId);
    const [isLoggedInTrainer] = useState(isTrainerLoggedIn);

    const jobId = job?.jobId || job?.id;

    const partner = job?.partner || {};

    const companyName =
        job?.companyDisplayName ||
        partner.companyName ||
        job?.companyName ||
        "Partner Company";

    const companyLocation =
        job?.companyLocation ||
        job?.location ||
        [partner.city, partner.state].filter(Boolean).join(", ") ||
        "India";

    const skills = getSkills(
        job?.parsedSkills || job?.skillsRequired
    );

    const status = String(job?.status || "PENDING").toUpperCase();

    // Check whether this trainer has already applied
    useEffect(() => {
    if (!jobId || !isLoggedInTrainer || !trainerId) {
        setAlreadyApplied(false);
        setCheckingApplication(false);
        return;
    }

        const checkApplication = async () => {
            setCheckingApplication(true);
            setApplicationError("");

            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${APPLICATION_API}/check?jobId=${encodeURIComponent(
                        jobId
                    )}&trainerId=${encodeURIComponent(trainerId)}`,
                    {
                        headers: token
                            ? { Authorization: `Bearer ${token}` }
                            : {},
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Unable to check application (${response.status}).`
                    );
                }

                const result = await response.json();

                setAlreadyApplied(Boolean(result.applied));
            } catch (error) {
                console.error("Application check error:", error);
                setApplicationError(error.message);
            } finally {
                setCheckingApplication(false);
            }
        };

        checkApplication();
    }, [jobId, trainerId,isLoggedInTrainer]);

    // Submit job application
    const handleApply = async () => {
        setApplicationError("");
        setApplicationMessage("");

        const token = localStorage.getItem("token");

        if (!token) {
            setApplicationError("Please login before applying for this job.");
            return;
        }

        if (!trainerId) {
            setApplicationError(
                "Trainer profile not found. Please login using your trainer account."
            );
            return;
        }

        if (!jobId) {
            setApplicationError("Job ID is missing.");
            return;
        }

        if (alreadyApplied) {
            setApplicationMessage("You have already applied for this job.");
            return;
        }

        setApplying(true);

        try {
            const response = await fetch(APPLICATION_API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    jobId: Number(jobId),
                    trainerId: Number(trainerId),
                    coverLetter: "",
                    resumeName: "",
                    remarks: "",
                }),
            });

            const result = await response.json().catch(() => ({}));

            if (response.status === 409) {
                setAlreadyApplied(true);
                setApplicationMessage(
                    result.message || "You have already applied for this job."
                );
                return;
            }

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    `Application failed (${response.status}).`
                );
            }

            setAlreadyApplied(true);

            setApplicationMessage(
                result.message || "Your application was submitted successfully!"
            );
        } catch (error) {
            console.error("Job application error:", error);
            setApplicationError(error.message);
        } finally {
            setApplying(false);
        }
    };

    if (!job) return null;

    return (
        <div
            className="job-modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="job-modal">

                {/* Header */}
                <div className="job-modal-header">
                    <div className="job-modal-company">
                        <div className="modal-company-logo">
                            <Building2 size={28} />
                        </div>

                        <div>
                            <span>HIRING PARTNER</span>
                            <h2>{companyName}</h2>
                        </div>
                    </div>

                    <button
                        className="modal-close-btn"
                        onClick={onClose}
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Job title */}
                <div className="job-modal-title">
                    <div>
                        <span
                            className={`modal-status modal-status-${status.toLowerCase()}`}
                        >
                            {status}
                        </span>

                        <h1>{job.jobTitle || "Job Opportunity"}</h1>

                        <div className="modal-location">
                            <MapPin size={16} />
                            {companyLocation}
                        </div>
                    </div>
                </div>

                {/* Quick information */}
                <div className="modal-info-grid">
                    <div className="modal-info-box">
                        <BriefcaseBusiness size={18} />
                        <span>Experience</span>
                        <strong>{job.experienceRequired || "Not specified"}</strong>
                    </div>

                   <div className="modal-info-box">
    <Clock3 size={18} />
    <span>Employment</span>
    <strong>
        {formatEmploymentType(job?.employeeType)}
    </strong>
</div>

                    <div className="modal-info-box">
                        <Users size={18} />
                        <span>Vacancies</span>
                        <strong>{job.vacancy || 0}</strong>
                    </div>

                    <div className="modal-info-box">
                        <IndianRupee size={18} />
                        <span>Salary</span>
                        <strong>
                            {formatSalary(job.salaryMin, job.salaryMax)}
                        </strong>
                    </div>
                </div>

                <div className="job-modal-body">

                    {/* LEFT */}
                    <div className="modal-main-column">
                        <section className="modal-section">
                            <div className="modal-section-heading">
                                <FileText size={18} />
                                <h3>Job Description</h3>
                            </div>

                            <p className="modal-description">
                                {job.jobDescription ||
                                    "No job description has been provided."}
                            </p>
                        </section>

                        <section className="modal-section">
                            <div className="modal-section-heading">
                                <BriefcaseBusiness size={18} />
                                <h3>Required Skills</h3>
                            </div>

                            <div className="modal-skills">
                                {skills.length > 0 ? (
                                    skills.map((skill, index) => (
                                        <span key={`${skill}-${index}`}>
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <span>Skills not specified</span>
                                )}
                            </div>
                        </section>

                        <section className="modal-section">
                            <div className="modal-section-heading">
                                <CalendarDays size={18} />
                                <h3>Application Timeline</h3>
                            </div>

                            <div className="timeline-box">
                                <div>
                                    <span>Posted On</span>
                                    <strong>{formatDate(job.createdAt)}</strong>
                                </div>

                                <div>
                                    <span>Application Deadline</span>
                                    <strong>
                                        {formatDate(job.applicationDeadline)}
                                    </strong>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* RIGHT */}
                    <aside className="modal-company-sidebar">
                        <div className="company-sidebar-heading">
                            <Building2 size={18} />
                            <h3>Company Details</h3>
                        </div>

                        <div className="company-detail-item">
                            <Building2 size={16} />
                            <div>
                                <span>Company</span>
                                <strong>{companyName}</strong>
                            </div>
                        </div>

                        {partner.companyType && (
                            <div className="company-detail-item">
                                <BriefcaseBusiness size={16} />
                                <div>
                                    <span>Company Type</span>
                                    <strong>{partner.companyType}</strong>
                                </div>
                            </div>
                        )}

                        {partner.name && (
                            <div className="company-detail-item">
                                <UserRound size={16} />
                                <div>
                                    <span>Contact Person</span>
                                    <strong>{partner.name}</strong>

                                    {partner.designation && (
                                        <small>{partner.designation}</small>
                                    )}
                                </div>
                            </div>
                        )}

                        {partner.email && (
                            <div className="company-detail-item">
                                <Mail size={16} />
                                <div>
                                    <span>Email</span>
                                    <strong>{partner.email}</strong>
                                </div>
                            </div>
                        )}

                        {partner.mobile && (
                            <div className="company-detail-item">
                                <Phone size={16} />
                                <div>
                                    <span>Phone</span>
                                    <strong>{partner.mobile}</strong>
                                </div>
                            </div>
                        )}

                        {partner.website && (
                            <div className="company-detail-item">
                                <Globe size={16} />
                                <div>
                                    <span>Website</span>
                                    <a
                                        href={
                                            partner.website.startsWith("http")
                                                ? partner.website
                                                : `https://${partner.website}`
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Visit Website
                                    </a>
                                </div>
                            </div>
                        )}

                        <div className="company-detail-item">
                            <MapPin size={16} />
                            <div>
                                <span>Location</span>
                                <strong>{companyLocation}</strong>

                                {partner.address && (
                                    <small>{partner.address}</small>
                                )}
                            </div>
                        </div>

                        {/* Apply section */}
                        <div className="modal-apply-box">
                            <span>Interested in this role?</span>

                            {applicationError && (
                                <p className="application-error">
                                    <AlertCircle size={15} />
                                    {applicationError}
                                </p>
                            )}

                            {applicationMessage && (
                                <p className="application-success">
                                    <CheckCircle2 size={15} />
                                    {applicationMessage}
                                </p>
                            )}

                           {!isLoggedInTrainer ? (
    <button
        type="button"
        onClick={() => {
            window.location.href = "/login";
        }}
    >
        Login to Apply
    </button>
) : (
    <button
        type="button"
        onClick={handleApply}
        disabled={
            applying ||
            checkingApplication ||
            alreadyApplied
        }
    >
        {checkingApplication ? (
            <>
                <Loader2 size={16} />
                Checking...
            </>
        ) : applying ? (
            <>
                <Loader2 size={16} />
                Applying...
            </>
        ) : alreadyApplied ? (
            <>
                <CheckCircle2 size={16} />
                Already Applied
            </>
        ) : (
            "Apply for this Job"
        )}
    </button>
)}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default JobDetailModal;
