import React, {
    useEffect,
    useMemo,
    useRef,
    useState,
    useCallback,
} from "react";
import {
    BriefcaseBusiness,
    Code2,
    GraduationCap,
    Brain,
    BookOpen,
    ArrowUpRight,
    Landmark,


} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
    Search,
    MapPin,
  
    
    UserRound,
    SlidersHorizontal,
    X,
    ChevronRight,
    Award,
    ChevronLeft,
    ChevronDown,
    Sparkles,
   
    CheckCircle2,
    Users,
    Building2,
    Clock3,
    ShieldCheck,
    Zap,
    Target,
    
   
   
    Cloud,
    Mail,
    Phone,
    FileSearch,
    Handshake,
    Rocket,
    ClipboardList,
} from "lucide-react";

import { getApprovedTrainers } from "../services/trainerService";

import {
    getTrainerProfile,
    getProfilePictureUrl,
} from "../services/trainerProfileService";

import "./Home.css";
import Banner from "../asset/class/img3.jpeg";
import Banner2 from "../asset/class/img4.jpeg";
import Banner3 from "../asset/class/img5.jpeg";
import Banner4 from "../asset/class/img6.jpeg";

const ITEMS_PER_PAGE = 8;


const techCategories = [
    {
        title: "Software Development",
        subtitle: "Build & Code",
        icon: Code2,
        skills: ["Java", "Python", "C++", "MERN"],
    },
    {
        title: "AI & Data",
        subtitle: "Data Intelligence",
        icon: Brain,
        skills: [
            "Data Science",
            "AIML",
            "GenAI",
            "Power BI",
        ],
    },
    {
        title: "Cloud & DevOps",
        subtitle: "Scale Faster",
        icon: Cloud,
        skills: [
            "AWS",
            "Azure",
            "DevOps",
            "Linux",
        ],
    },
];


const domainCategories = [
    {
        title: "IT / Corporate Trainer",
        subtitle: "CORPORATE LEARNING",
        icon: BriefcaseBusiness,
        keywords: [
            "IT",
            "software",
            "technology",
            "java",
            "python",
            "javascript",
            "react",
            "mern",
            "node",
            "spring boot",
            "web development",
            "full stack",
            "backend",
            "frontend",
            "docker",
            "aws",
            "cloud",
            "data science",
            "machine learning",
            "artificial intelligence",
            "generative ai",
            "power bi",
            "data analytics",
        ],
    },
    {
        title: "Technical / Engineering Trainer",
        subtitle: "TECHNICAL EDUCATION",
        icon: Code2,
        keywords: [
            "engineering",
            "technical",
            "developer",
            "programming",
            "coding",
            "c++",
            "c",
            "dsa",
            "computer science",
            "electronics",
            "mechanical",
            "civil",
            "electrical",
            "embedded systems",
            "robotics",
        ],
    },
    {
        title: "NEET Faculty",
        subtitle: "MEDICAL ENTRANCE",
        icon: GraduationCap,
        keywords: [
            "neet",
            "medical",
            "biology",
            "botany",
            "zoology",
            "anatomy",
            "physiology",
        ],
    },
    {
        title: "JEE Faculty",
        subtitle: "ENGINEERING ENTRANCE",
        icon: Brain,
        keywords: [
            "jee",
            "iit jee",
            "physics",
            "chemistry",
            "mathematics",
            "maths",
            "engineering entrance",
        ],
    },
    {
        title: "Home Tutor",
        subtitle: "PERSONALIZED LEARNING",
        icon: BookOpen,
        keywords: [
            "home tutor",
            "tutor",
            "home tuition",
            "school teaching",
            "primary teaching",
            "secondary teaching",
            "cbse",
            "icse",
            "class 1",
            "class 2",
            "class 10",
            "class 12",
        ],
    },
    {
        title: "Bank / SSC / PO Expert",
        subtitle: "COMPETITIVE EXAM PREPARATION",
        icon: Landmark,
        keywords: [
            "bank",
            "banking",
            "ssc",
            "po",
            "ibps",
            "sbi",
            "rrb",
            "quantitative aptitude",
            "reasoning",
            "general awareness",
            "competitive exam",
        ],
    },
    {
        title: "MBA / CAT / CLAT Expert",
        subtitle: "ENTRANCE EXAM PREPARATION",
        icon: GraduationCap,
        keywords: [
            "mba",
            "cat",
            "clat",
            "management",
            "law",
            "business studies",
            "logical reasoning",
            "verbal ability",
        ],
    },
    {
        title: "Industry Expert",
        subtitle: "PROFESSIONAL & CORPORATE TRAINING",
        icon: BriefcaseBusiness,
        keywords: [
            "industry",
            "professional",
            "digital marketing",
            "seo",
            "social media marketing",
            "google ads",
            "content marketing",
            "sales",
            "human resources",
            "hr",
            "finance",
            "accounting",
            "leadership",
            "communication skills",
        ],
    },
];
const processSteps = [
    {
        icon: FileSearch,
        title: "Search & Filter",
        description:
            "Browse verified trainer profiles by technology, location and commercial rate.",
    },
    {
        icon: ClipboardList,
        title: "Compare Profiles",
        description:
            "Review skills, experience and education to shortlist the right fit.",
    },
    {
        icon: Handshake,
        title: "Connect Directly",
        description:
            "Download resumes and reach out to trainers who match your requirement.",
    },
    {
        icon: Rocket,
        title: "Start Training",
        description:
            "Finalize the engagement and kick off your training program with confidence.",
    },
];

const heroReviews = [
    {
        quote: "CertED helped us find experienced trainers for our technical training requirements. The coordination was smooth and quick.",
        name: "Rahul Sharma",
        role: "Corporate Training Partner",
    },
    {
        quote: "A great platform to showcase my skills and connect with organizations looking for professional trainers.",
        name: "Amit Verma",
        role: "Independent Technical Trainer",
    },
    {
        quote: "We found relevant trainers across multiple technologies without spending too much time on sourcing.",
        name: "Priya Singh",
        role: "HR & L&D Manager",
    },
    {
        quote: "The platform makes trainer discovery simple. The profile details help us identify the right expertise.",
        name: "Neha Gupta",
        role: "Academic Partner",
    },
];
const testimonials = [
    {
        quote:
            "CertED helped us connect with relevant trainers quickly and reduced the time spent on sourcing.",
        name: "Training Partner",
        role: "Corporate Learning Team",
    },
    {
        quote:
            "The platform makes it easy to showcase my expertise and discover relevant training opportunities.",
        name: "Technical Trainer",
        role: "Independent Trainer",
    },
    {
        quote:
            "The quality of trainer profiles and the speed of coordination made the process much easier.",
        name: "Academic Partner",
        role: "Institutional Training Team",
    },
];

// Helper function to parse Experience and Education JSON
const parseJsonArray = (value) => {
    if (!value) return [];

    if (Array.isArray(value)) {
        return value;
    }

    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Error parsing profile data:", error);
        return [];
    }
};

// Your React component



function Home() {

    const navigate = useNavigate();
    const [selectedDomain, setSelectedDomain] = useState("");


    // =========================================================
    // TRAINERS
    // =========================================================

    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);


    // =========================================================
    // SEARCH / FILTERS
    // =========================================================

    const [search, setSearch] = useState("");
    const [technology, setTechnology] = useState("");
    const [location, setLocation] = useState("");
    const [rate, setRate] = useState("");


    // =========================================================
    // PAGINATION / UI
    // =========================================================

    const [currentPage, setCurrentPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [testimonialIndex, setTestimonialIndex] =
        useState(0);

    // Remounting the testimonial content on change lets
    // Home.css's own "certedReveal" mount-animation replay
    // naturally, with no extra CSS needed.
    const [testimonialAnimKey, setTestimonialAnimKey] =
        useState(0);


    // =========================================================
    // PROFILE MODAL
    // =========================================================

    const [selectedTrainer, setSelectedTrainer] =
        useState(null);

    const [selectedTrainerProfile, setSelectedTrainerProfile] =
        useState(null);

    const [profileLoading, setProfileLoading] =
        useState(false);

    const [profileImage, setProfileImage] =
        useState(null);


    // =========================================================
    // TRAINER CARD PROFILE IMAGES
    // =========================================================

    const [trainerImages, setTrainerImages] =
        useState({});

    const trainerImageUrlsRef = useRef({});


    // =========================================================
    // LOAD ALL TRAINERS
    // =========================================================

    useEffect(() => {
        loadTrainers();
    }, []);


    const loadTrainers = async () => {

        try {

            setLoading(true);

            const response = await getApprovedTrainers();

            let data = [];

            if (Array.isArray(response)) {

                data = response;

            } else if (Array.isArray(response?.data)) {

                data = response.data;

            } else if (Array.isArray(response?.content)) {

                data = response.content;

            }

            setTrainers(data);

        } catch (error) {

            console.error(
                "Unable to load trainers:",
                error
            );

            setTrainers([]);

        } finally {

            setLoading(false);

        }
    };

    const handleDomainClick = (category) => {
    setSelectedDomain(category.title);
    setSearch("");
    setTechnology("");
    setLocation("");
    setRate("");
    setCurrentPage(1);

    setTimeout(() => {
        document
            .getElementById("trainer-directory")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
    }, 100);
};


    // =========================================================
    // BASIC HELPERS
    // =========================================================

    const safeString = (value) => {

        if (
            value === null ||
            value === undefined
        ) {
            return "";
        }

        return String(value);
    };


    const getInitials = (name) => {

        const cleanName =
            safeString(name).trim();

        if (!cleanName) {
            return "TR";
        }

        return (
            cleanName
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map(
                    (word) =>
                        word
                            .charAt(0)
                            .toUpperCase()
                )
                .join("") || "TR"
        );
    };


    const normalizeSkills = (skills) => {

        if (Array.isArray(skills)) {

            return skills
                .map(
                    (skill) =>
                        safeString(skill).trim()
                )
                .filter(Boolean);
        }


        if (typeof skills === "string") {

            return skills
                .split(",")
                .map(
                    (skill) => skill.trim()
                )
                .filter(Boolean);
        }


        return [];
    };

    const parseJsonArray = (value) => {
    if (Array.isArray(value)) {
        return value;
    }

    if (typeof value === "string" && value.trim()) {
        try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.warn("Unable to parse trainer details:", error);
            return [];
        }
    }

    return [];
};
// Match selected technology with trainer skills
const isTechnologyMatch = (skills, selectedTechnology) => {

    if (!selectedTechnology) return true;

    const escapedTechnology = selectedTechnology
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const pattern = new RegExp(
        `(^|[^a-z0-9])${escapedTechnology}($|[^a-z0-9])`,
        "i"
    );

    return skills.some((skill) =>
        pattern.test(safeString(skill))
    );
};

    const getTrainerRate = (trainer) => {

        const value =
            trainer?.rate ??
            trainer?.commercialRate ??
            trainer?.expectedRate ??
            trainer?.price ??
            0;

        const number = Number(
            String(value).replace(
                /[^\d.]/g,
                ""
            )
        );

        return Number.isFinite(number)
            ? number
            : 0;
    };


    const getExperience = (trainer) => {

        return safeString(
            trainer?.experience ??
                trainer?.yearsOfExperience ??
                trainer?.exp ??
                ""
        ).trim();
    };


    const getLocation = (trainer) => {

        const city =
            safeString(
                trainer?.city
            ).trim();

        const state =
            safeString(
                trainer?.state
            ).trim();


        if (city && state) {

            return `${city}, ${state}`;

        }


        return (
            city ||
            state ||
            "Location not specified"
        );
    };


    // =========================================================
    // FILTER TRAINERS
    // =========================================================

 const filteredTrainers = useMemo(() => {
    const query = search.trim().toLowerCase();

    const selectedCategory = domainCategories.find(
        (category) => category.title === selectedDomain
    );

    return trainers.filter((trainer) => {
        const trainerName = safeString(
            trainer?.name || trainer?.fullName
        ).toLowerCase();

        const trainerEmail = safeString(
            trainer?.email
        ).toLowerCase();

        const trainerLocation = getLocation(trainer).toLowerCase();

        const trainerSkillsArray = normalizeSkills(trainer?.skills);

        const trainerSkills = trainerSkillsArray
            .join(" ")
            .toLowerCase();

        // Search filter
        const matchesSearch =
            !query ||
            trainerName.includes(query) ||
            trainerEmail.includes(query) ||
            trainerLocation.includes(query) ||
            trainerSkills.includes(query);

        // Technology filter
        const matchesTechnology = isTechnologyMatch(
            trainerSkillsArray,
            technology
        );

        // Location filter
        const matchesLocation =
            !location ||
            trainerLocation.includes(location.toLowerCase());

        // Commercial rate filter
        const trainerRate = getTrainerRate(trainer);

        const matchesRate =
            !rate ||
            (rate === "under-1000" &&
                trainerRate > 0 &&
                trainerRate < 1000) ||
            (rate === "1000-2000" &&
                trainerRate >= 1000 &&
                trainerRate <= 2000) ||
            (rate === "2000-plus" &&
                trainerRate > 2000);

        // Domain filter: use actual trainer API fields
        const trainerDomainText = [
            trainer?.skills,
            trainer?.remark,
            trainer?.professionalType,
            trainer?.professionalSummary,
            trainer?.subjects,
            trainer?.examSpecialization,
            trainer?.education,
            trainer?.educationDetails,
            trainer?.experienceDetails,
        ]
            .map((value) => safeString(value).toLowerCase())
            .join(" ");

        const matchesDomain =
            !selectedCategory ||
            selectedCategory.keywords.some((keyword) =>
                trainerDomainText.includes(keyword.toLowerCase())
            );

        return (
            matchesSearch &&
            matchesTechnology &&
            matchesLocation &&
            matchesRate &&
            matchesDomain
        );
    });
}, [
    trainers,
    search,
    technology,
    location,
    rate,
    selectedDomain,
]);

    // =========================================================
    // PAGINATION
    // =========================================================

    const totalPages = Math.max(
        1,
        Math.ceil(
            filteredTrainers.length /
                ITEMS_PER_PAGE
        )
    );


    const visibleTrainers = useMemo(() => {

        const start =
            (currentPage - 1) *
            ITEMS_PER_PAGE;


        return filteredTrainers.slice(
            start,
            start + ITEMS_PER_PAGE
        );

    }, [
        filteredTrainers,
        currentPage,
    ]);

useEffect(() => {
    setCurrentPage(1);
}, [search, technology, location, rate, selectedDomain]);


    useEffect(() => {

        if (
            currentPage >
            totalPages
        ) {
            setCurrentPage(
                totalPages
            );
        }

    }, [
        currentPage,
        totalPages,
    ]);


    // =========================================================
    // FETCH PROFILE IMAGES FOR VISIBLE TRAINERS
    // =========================================================

    useEffect(() => {

        if (
            !visibleTrainers ||
            visibleTrainers.length === 0
        ) {
            return;
        }


        let cancelled = false;


        const loadTrainerImages = async () => {

            const token =
                localStorage.getItem(
                    "token"
                );


            for (
                const trainer
                of visibleTrainers
            ) {

                const trainerId =
                    trainer?.id;


                if (!trainerId) {
                    continue;
                }


                if (
                    trainerImageUrlsRef
                        .current[
                            trainerId
                        ]
                ) {
                    continue;
                }


                try {

                    const imageUrl =
                        getProfilePictureUrl(
                            trainerId
                        );


                    const response =
                        await fetch(
                            `${imageUrl}?t=${Date.now()}`,
                            {
                                headers: {
                                    ...(token
                                        ? {
                                            Authorization:
                                                `Bearer ${token}`,
                                        }
                                        : {}),
                                },
                            }
                        );


                    if (
                        !response.ok
                    ) {
                        continue;
                    }


                    const blob =
                        await response.blob();


                    if (
                        !blob ||
                        blob.size === 0
                    ) {
                        continue;
                    }


                    const objectUrl =
                        URL.createObjectURL(
                            blob
                        );


                    if (
                        cancelled
                    ) {

                        URL.revokeObjectURL(
                            objectUrl
                        );

                        continue;
                    }


                    trainerImageUrlsRef
                        .current[
                            trainerId
                        ] = objectUrl;


                    setTrainerImages(
                        (previous) => ({
                            ...previous,
                            [trainerId]:
                                objectUrl,
                        })
                    );

                } catch (error) {

                    console.warn(
                        `Unable to load profile image for trainer ${trainerId}:`,
                        error
                    );

                }
            }
        };


        loadTrainerImages();


        return () => {

            cancelled = true;

        };

    }, [visibleTrainers]);


    // =========================================================
    // CLEAN UP ALL TRAINER IMAGE OBJECT URLS
    // =========================================================

    useEffect(() => {

        return () => {

            Object.values(
                trainerImageUrlsRef.current
            ).forEach(
                (url) => {

                    try {

                        URL.revokeObjectURL(
                            url
                        );

                    } catch (error) {

                        // Ignore cleanup errors

                    }
                }
            );


            trainerImageUrlsRef.current =
                {};

        };

    }, []);


    // =========================================================
    // FILTER HELPERS
    // =========================================================

    const clearFilters = () => {

        setSearch("");
        setTechnology("");
        setLocation("");
        setRate("");
        setCurrentPage(1);

    };


   const hasFilters = Boolean(
    search || technology || location || rate || selectedDomain
);

    // =========================================================
    // RESUME DOWNLOAD
    // =========================================================

    const downloadResume = (trainer) => {

        if (!trainer?.id) {
            return;
        }


        const resumeUrl =
            `/api/trainers/resume/${trainer.id}`;


        window.open(
            resumeUrl,
            "_blank",
            "noopener,noreferrer"
        );

    };


    // =========================================================
    // VIEW TRAINER PROFILE
    // =========================================================

    const viewProfile = async (trainer) => {

        if (!trainer?.id) {
            return;
        }


        setSelectedTrainer(trainer);
        setSelectedTrainerProfile(null);
        setProfileImage(null);
        setProfileLoading(true);


        try {

            const response =
                await getTrainerProfile(
                    trainer.id
                );


            const profileData =
                response?.data ||
                response ||
                {};

                console.log("TRAINER PROFILE API RESPONSE:", profileData);


            setSelectedTrainerProfile(
                profileData
            );


            try {

                const imageUrl =
                    getProfilePictureUrl(
                        trainer.id
                    );


                const token =
                    localStorage.getItem(
                        "token"
                    );


                const imageResponse =
                    await fetch(
                        `${imageUrl}?t=${Date.now()}`,
                        {
                            headers: {
                                ...(token
                                    ? {
                                        Authorization:
                                            `Bearer ${token}`,
                                    }
                                    : {}),
                            },
                        }
                    );


                if (
                    imageResponse.ok
                ) {

                    const blob =
                        await imageResponse.blob();


                    if (
                        blob &&
                        blob.size > 0
                    ) {

                        const objectUrl =
                            URL.createObjectURL(
                                blob
                            );


                        setProfileImage(
                            objectUrl
                        );
                    }
                }

            } catch (imageError) {

                console.warn(
                    "Unable to load trainer profile picture:",
                    imageError
                );

            }

        } catch (error) {

            console.error(
                "Unable to load trainer profile:",
                error
            );


            setSelectedTrainerProfile({
                trainer,
                details: {},
                education: [],
                experience: [],
            });

        } finally {

            setProfileLoading(
                false
            );

        }
    };


    // =========================================================
    // CLOSE PROFILE MODAL
    // =========================================================

    const closeProfileModal = () => {

        if (profileImage) {

            try {

                URL.revokeObjectURL(
                    profileImage
                );

            } catch (error) {

                // Ignore object URL cleanup errors

            }
        }


        setProfileImage(null);
        setSelectedTrainer(null);
        setSelectedTrainerProfile(null);
        setProfileLoading(false);

    };


    // =========================================================
    // NAVIGATION
    // =========================================================

    const scrollToDirectory = () => {
    requestAnimationFrame(() => {
        document
            .getElementById("trainer-directory")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
    });
};


    const goToJobs = () =>
        navigate("/jobs");


    const goToTrainerRegister = () =>
        navigate("/trainer-register");


    const goToPartnerRegister = () =>
        navigate("/partner-register");


    // =========================================================
    // TESTIMONIALS
    // =========================================================

    const nextTestimonial = useCallback(() => {

        setTestimonialIndex(
            (previous) =>
                (
                    previous + 1
                ) %
                testimonials.length
        );

        setTestimonialAnimKey((k) => k + 1);

    }, []);


    const previousTestimonial = () => {

        setTestimonialIndex(
            (previous) =>
                (
                    previous -
                    1 +
                    testimonials.length
                ) %
                testimonials.length
        );

        setTestimonialAnimKey((k) => k + 1);

    };


    // Auto-rotate testimonials for a livelier section.
    // Home.css already animates .testimonial-content on
    // mount ("certedReveal"), so remounting it via the key
    // below replays that fade-in automatically.
    useEffect(() => {

        const interval = setInterval(() => {
            nextTestimonial();
        }, 6000);

        return () => clearInterval(interval);

    }, [nextTestimonial]);


    // =========================================================
    // STATS
    // =========================================================

    const stats = [

        {
            value:
                `${trainers.length || 100}+`,
            label:
                "Trainer Profiles",
            icon: Users,
        },

        {
            value: "50+",
            label:
                "Skill Categories",
            icon: Award,
        },

        {
            value:
                "Pan India",
            label:
                "Training Reach",
            icon: MapPin,
        },

        {
            value:
                "24/7",
            label:
                "Opportunity Discovery",
            icon: Zap,
        },

    ];


    // =========================================================
    // SELECTED TRAINER â€” DERIVED RESUME DATA
    // =========================================================

    // =========================================================
// SELECTED TRAINER â€” DERIVED RESUME DATA
// =========================================================

// =========================================================
// SELECTED TRAINER â€” DERIVED RESUME DATA
// =========================================================

const profileRecord =
    selectedTrainerProfile?.trainer ||
    selectedTrainerProfile ||
    {};

const resumeSkills = selectedTrainer
    ? normalizeSkills(
        profileRecord?.skills ??
        selectedTrainer?.skills
    )
    : [];

const resumeEducation = parseJsonArray(
    profileRecord?.educationDetails ??
    profileRecord?.education_details ??
    selectedTrainerProfile?.education ??
    selectedTrainer?.educationDetails ??
    selectedTrainer?.education_details
);

const resumeExperience = parseJsonArray(
    profileRecord?.experienceDetails ??
    profileRecord?.experience_details ??
    selectedTrainerProfile?.experience ??
    selectedTrainer?.experienceDetails ??
    selectedTrainer?.experience_details
);

const resumeSummary = safeString(
    profileRecord?.professionalSummary ??
    profileRecord?.professional_summary ??
    profileRecord?.summary ??
    profileRecord?.bio ??
    profileRecord?.about ??
    selectedTrainer?.professionalSummary ??
    selectedTrainer?.professional_summary ??
    ""
).trim();



    // =========================================================
    // RENDER
    // =========================================================

    return (

        <main className="home-page">


            {/* =================================================
                HERO SECTION
            ================================================= */}

            <section className="hero-section">

                <div className="hero-bg-grid" />

                <div className="hero-glow glow-one" />
                <div className="hero-glow glow-two" />

                <div className="hero-container">

                    <div className="hero-content">

                        <div className="hero-badge">
                            <span />
                            India's Trainer Marketplace
                        </div>

                        <h1>
                            Connect with
                            {" "}
                            <span>Right Talent</span>
                        </h1>

                        <p>
                           Discover skilled professionals, trusted partners, leading institutes and opportunities across industries. Build meaningful connections and grow together.
                        </p>

                        <div className="hero-buttons">

                            <button
                                className="hero-primary"
                                onClick={scrollToDirectory}
                            >
                                <Search size={16} />
                                Find Experts
                                <ArrowUpRight size={16} />
                            </button>

                            <button
    className="hero-secondary"
    onClick={goToTrainerRegister}
>
    Become an Expert
    <ArrowUpRight size={16} />
</button>

                        </div>

                        <div className="hero-mini-proof">

                            <div className="proof-stack">
                                <span>CE</span>
                                <span>RT</span>
                                <span>ED</span>
                                <span>+</span>
                            </div>

                            <div className="hero-proof-text">
                                <strong>
                                    {trainers.length || 100}+ trainers onboard
                                </strong>
                                <small>
                                    Verified profiles across India
                                </small>
                            </div>

                        </div>

                    </div>

                    <div className="hero-visual">

                        <div className="hero-circle circle-one" />
                        <div className="hero-circle circle-two" />



<div className="hero-image-card hero-scroll-card">

    <div className="hero-scroll-grid">

        {/* LEFT COLUMN - IMAGES */}
    <div className="hero-scroll-column">
  <div className="hero-scroll-track scroll-down">
    {[Banner, Banner2, Banner3, Banner4, Banner, Banner2, Banner3, Banner4].map(
      (image, index) => (
        <img
          key={index}
          src={image}
          alt={`Training session ${index + 1}`}
        />
      )
    )}
  </div>
</div>

        {/* RIGHT COLUMN - REVIEWS */}
        <div className="hero-scroll-column">
            <div className="hero-review-track">

                {[...heroReviews, ...heroReviews].map((review, index) => (
                    <div className="hero-review-card" key={index}>

                        <div className="hero-review-stars">
                            ★★★★★
                        </div>

                        <p>"{review.quote}"</p>

                        <div className="hero-review-author">
                            <strong>{review.name}</strong>
                            <span>{review.role}</span>
                        </div>

                    </div>
                ))}

            </div>
        </div>

    </div>

</div>

    {/* <div className="image-overlay" />

    <div className="image-caption">
        <span>TRAINER MARKETPLACE</span>
        <strong>
            Building skilled teams,
            one trainer at a time.
        </strong>
    </div> */}



{/* 
                        <div className="floating-card floating-top">

                            <div className="floating-icon">
                                <ShieldCheck size={17} />
                            </div>

                            <div>
                                <strong>Verified</strong>
                                <span>Trainer profiles</span>
                            </div>

                        </div>

                        <div className="floating-card floating-bottom">

                            <Zap size={17} />

                            <div>
                                <strong>Fast Matching</strong>
                                <span>Skill based search</span>
                            </div>

                        </div> */}

                    </div>

                </div>

              
            </section>


            {/* =================================================
                STATS SECTION
            ================================================= */}

            <section className="stats-section">

                <div className="stats-container">

                    {stats.map(
                        (stat, index) => {

                            const Icon = stat.icon;

                            return (

                                <div
                                    className="stat-box"
                                    key={index}
                                >

                                    <div className="stat-icon">
                                        <Icon size={20} />
                                    </div>

                                    <div>
                                        <strong>{stat.value}</strong>
                                        <span>{stat.label}</span>
                                    </div>

                                </div>

                            );

                        }
                    )}

                </div>

            </section>


            {/* =================================================
                EXPERTISE / TECH CATEGORIES
            ================================================= */}

            
<section className="expertise-section">

    <div className="section-shell">

        {/* SECTION HEADING */}
        <div className="section-title">

            <div>
                <span>EXPLORE OUR EXPERTISE</span>

                <h2>
                    Find Experts by <b>Domain</b>
                </h2>
            </div>

            <p>
                Explore professional domains and discover
                the right expertise across the WORKDO platform.
            </p>

        </div>


        {/* AUTO SCROLLING DOMAIN CARDS */}
        <div className="expertise-slider">

            <div className="expertise-track">

                {/* FIRST GROUP */}
                <div className="expertise-group">

                    {domainCategories.map((category, index) => {

                        const Icon = category.icon;

                        return (

                           <div
    className="expertise-card"
    key={`first-${category.title}`}
    role="button"
    tabIndex={0}
    onClick={() => handleDomainClick(category)}
    onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleDomainClick(category);
        }
    }}
>

                                <span className="expertise-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="expertise-icon">
                                    <Icon size={25} />
                                </div>

                                <span className="expertise-subtitle">
                                    {category.subtitle}
                                </span>

                                <h3>{category.title}</h3>

                                <div className="expertise-arrow">
                                    <ArrowUpRight size={19} />
                                </div>

                            </div>

                        );

                    })}

                </div>


                {/* DUPLICATE GROUP FOR CONTINUOUS SCROLL */}
                <div className="expertise-group" aria-hidden="true">

                    {domainCategories.map((category, index) => {

                        const Icon = category.icon;

                        return (

                            <div
                                className="expertise-card"
                                key={`second-${category.title}`}
                            >

                                <span className="expertise-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="expertise-icon">
                                    <Icon size={25} />
                                </div>

                                <span className="expertise-subtitle">
                                    {category.subtitle}
                                </span>

                                <h3>{category.title}</h3>

                                <div className="expertise-arrow">
                                    <ArrowUpRight size={19} />
                                </div>

                            </div>

                        );

                    })}

                </div>

            </div>

        </div>

    </div>

</section>



            {/* =================================================
                NETWORK / PARTNER BANNER
            ================================================= */}

            <section className="network-section">

                <div className="network-container">

                    <div className="network-content">

                        <span>FOR ORGANIZATIONS</span>

                        <h2>
                            Build a training team with{" "}
                            <b>Pan India reach</b>
                        </h2>

                        <p>
                            Post your requirement once and get matched
                            with verified trainers across technology,
                            location and budget â€” no more endless
                            sourcing calls.
                        </p>

                        <button onClick={goToPartnerRegister}>
                            <Building2 size={16} />
                            Register as Partner
                            <ArrowUpRight size={16} />
                        </button>

                    </div>

                    <div className="network-image">

                        <img
                            src={Banner}
                            alt="Training network"
                        />

                        <div className="network-image-overlay" />

                        <div className="network-stat-card">
                            <strong>{trainers.length || 100}+</strong>
                            <span>Active trainer network</span>
                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                TRAINER DIRECTORY
            ================================================= */}

           <section
    className="directory-section"
    id="trainer-directory"
>

                <div className="section-shell">

                    <div className="directory-title">

                        <div>
                            <span>TRAINER DIRECTORY</span>
                            <h2>
                                Discover Expert <b>Trainers</b>
                            </h2>
                        </div>

                        <div className="profile-count">
                            <Users size={18} />
                            <div>
                                <strong>{filteredTrainers.length}</strong>
                                <span>Trainers found</span>
                            </div>
                        </div>

                    </div>

                    <div className="directory-toolbar">

                        <div className="directory-search">
                            <Search size={16} />
                            <input
                                type="text"
                                placeholder="Search trainers, skills or location..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        <button
                            className="filter-button"
                            onClick={() =>
                                setShowFilters(!showFilters)
                            }
                        >
                            <SlidersHorizontal size={16} />
                            Filters
                            <ChevronDown
                                className="chevron-up"
                                size={15}
                                style={{
                                    transform: showFilters
                                        ? "rotate(180deg)"
                                        : "none",
                                }}
                            />
                        </button>

                    </div>

                    {showFilters && (

                        <div className="advanced-filters">

                            <div>
                                <label>Technology</label>
                                <select
                                    value={technology}
                                    onChange={(e) =>
                                        setTechnology(e.target.value)
                                    }
                                >
                                    <option value="">All Technologies</option>
                                    <option value="Java">Java</option>
                                    <option value="Python">Python</option>
                                    <option value="MERN">MERN</option>
                                    <option value="C++">C++</option>
                                    <option value="Data Science">Data Science</option>
                                    <option value="AIML">AIML</option>
                                    <option value="GenAI">GenAI</option>
                                    <option value="Power BI">Power BI</option>
                                    <option value="AWS">AWS</option>
                                    <option value="Azure">Azure</option>
                                    <option value="DevOps">DevOps</option>
                                    <option value="Linux">Linux</option>
                                </select>
                            </div>

                            <div>
                                <label>Location</label>
                                <div className="filter-location">
                                    <MapPin size={14} />
                                    <input
                                        type="text"
                                        placeholder="City or state"
                                        value={location}
                                        onChange={(e) =>
                                            setLocation(e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <div>
                                <label>Commercial Rate</label>
                                <select
                                    value={rate}
                                    onChange={(e) =>
                                        setRate(e.target.value)
                                    }
                                >
                                    <option value="">Any Rate</option>
                                    <option value="under-1000">Under â‚¹1,000</option>
                                    <option value="1000-2000">â‚¹1,000 â€“ â‚¹2,000</option>
                                    <option value="2000-plus">â‚¹2,000+</option>
                                </select>
                            </div>

                            <div>
                                <label>&nbsp;</label>
                                <button
                                    className="reset-button"
                                    onClick={clearFilters}
                                    disabled={!hasFilters}
                                >
                                    Reset Filters
                                </button>
                            </div>

                        </div>

                    )}

                    {loading ? (

                        <div className="trainer-grid">
                            {Array.from({ length: 4 }).map(
                                (_, index) => (
                                    <div
                                        className="trainer-skeleton"
                                        key={index}
                                    />
                                )
                            )}
                        </div>

                    ) : filteredTrainers.length === 0 ? (

                        <div className="empty-state">

                            <UserRound />

                            <h3>No trainers found</h3>

                            <p>
                                Try changing your search or filters
                                to see more trainer profiles.
                            </p>

                            {hasFilters && (
                                <button
                                    className="reset-button"
                                    onClick={clearFilters}
                                >
                                    Clear Filters
                                </button>
                            )}

                        </div>

                    ) : (

                        <div className="trainer-grid">

                            {visibleTrainers.map(
                                (trainer, index) => {

                                    const trainerName =
                                        safeString(
                                            trainer?.name ||
                                            trainer?.fullName ||
                                            "Trainer"
                                        ).trim();

                                    const skills =
                                        normalizeSkills(
                                            trainer?.skills
                                        );

                                    const experience =
                                        getExperience(trainer);

                                    const trainerLocation =
                                        getLocation(trainer);

                                    const trainerRate =
                                        getTrainerRate(trainer);

                                    const image =
                                        trainerImages[trainer?.id];

                                    const serial =
                                        (currentPage - 1) *
                                            ITEMS_PER_PAGE +
                                        index +
                                        1;

                                    return (

                                        <article
                                            className="trainer-card"
                                            key={trainer?.id}
                                        >

                                            <span className="trainer-card-number">
                                                {serial}
                                            </span>

                                            <div className="trainer-head">

                                                <div className="trainer-avatar">
                                                    {image ? (
                                                        <img
                                                            src={image}
                                                            alt={trainerName}
                                                            style={{
                                                                width: "100%",
                                                                height: "100%",
                                                                objectFit: "cover",
                                                                borderRadius: "inherit",
                                                            }}
                                                            onError={() => {
                                                                setTrainerImages(
                                                                    (previous) => {
                                                                        const next = {
                                                                            ...previous,
                                                                        };
                                                                        delete next[trainer.id];
                                                                        return next;
                                                                    }
                                                                );
                                                            }}
                                                        />
                                                    ) : (
                                                        getInitials(trainerName)
                                                    )}
                                                </div>

                                                <div className="trainer-info">

                                                    <h3>{trainerName}</h3>

                                                    <p>
                                                        {safeString(
                                                            trainer?.designation ||
                                                            trainer?.title ||
                                                            "Professional Trainer"
                                                        )}
                                                    </p>

                                                    <p>
                                                        {trainerLocation}
                                                        {experience
                                                            ? ` â€¢ ${experience}`
                                                            : ""}
                                                    </p>

                                                </div>

                                            </div>

                                            <div className="trainer-skills">

                                                {skills.length > 0 ? (

                                                    <>
                                                        {skills.slice(0, 4).map(
                                                            (skill) => (
                                                                <span key={skill}>
                                                                    {skill}
                                                                </span>
                                                            )
                                                        )}

                                                        {skills.length > 4 && (
                                                            <span>
                                                                +{skills.length - 4}
                                                            </span>
                                                        )}
                                                    </>

                                                ) : (

                                                    <span>
                                                        Skills not listed
                                                    </span>

                                                )}

                                            </div>

                                            <div className="trainer-footer">

                                                <div className="trainer-rate">
                                                    <small>Rate</small>
                                                    <strong>
                                                        {trainerRate > 0
                                                            ? `â‚¹${trainerRate}/day`
                                                            : "On request"}
                                                    </strong>
                                                </div>

                                                <div className="trainer-actions">

                                                    

                                                    <button
                                                        className="profile-btn"
                                                        onClick={() =>
                                                            viewProfile(trainer)
                                                        }
                                                    >
                                                        View Profile
                                                    </button>

                                                </div>

                                            </div>

                                        </article>

                                    );

                                }
                            )}

                        </div>

                    )}

                    {!loading &&
                        filteredTrainers.length > 0 && (

                            <div className="pagination">

                                <button
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((previous) =>
                                            Math.max(1, previous - 1)
                                        )
                                    }
                                    aria-label="Previous page"
                                >
                                    <ChevronLeft size={15} />
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (
                                    <button
                                        key={page}
                                        className={
                                            currentPage === page
                                                ? "active"
                                                : ""
                                        }
                                        onClick={() =>
                                            setCurrentPage(page)
                                        }
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    disabled={
                                        currentPage === totalPages
                                    }
                                    onClick={() =>
                                        setCurrentPage((previous) =>
                                            Math.min(
                                                totalPages,
                                                previous + 1
                                            )
                                        )
                                    }
                                    aria-label="Next page"
                                >
                                    <ChevronRight size={15} />
                                </button>

                            </div>

                        )}

                </div>

            </section>


            {/* =================================================
                PROCESS SECTION â€” HOW IT WORKS
            ================================================= */}

            <section className="process-section">

                <div className="process-title">
                    <h2>How CertED Works</h2>
                    <p>
                        A simple, four-step path from search to
                        a confirmed training engagement.
                    </p>
                </div>

                <div className="process-grid">

                    {processSteps.map((step, index) => {

                        const Icon = step.icon;

                        return (

                            <div
                                className="process-card"
                                key={step.title}
                            >
                                <span>{index + 1}</span>

                                <Icon size={26} />

                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>

                        );

                    })}

                </div>

            </section>


            {/* =================================================
                FINAL CTA
            ================================================= */}

            <section className="final-cta">

                <div className="cta-background">
                    <span style={{ top: "18%", left: "12%" }} />
                    <span style={{ top: "62%", left: "78%" }} />
                    <span style={{ top: "80%", left: "30%" }} />
                </div>

                <div className="cta-content">

                    <h2>Ready to Find the Right Trainer?</h2>

                    <p>
                        Explore expert trainers, compare skills
                        and experience, and connect with the right
                        training professional for your requirement.
                    </p>

                    <div>

                        <button onClick={scrollToDirectory}>
                            <Search size={16} />
                            Find a Trainer
                        </button>

                        <button onClick={goToPartnerRegister}>
                            <Building2 size={16} />
                            Post Requirement
                        </button>

                    </div>

                </div>

            </section>


            {/* =================================================
                TESTIMONIALS
            ================================================= */}

            <section className="testimonial-section">

                <div className="testimonial-box">

                    <div className="testimonial-left">

                        <h2>What Our Community Says</h2>

                        <p>
                            Feedback from trainers and organizations
                            who found the right match through CertED.
                        </p>

                    </div>
                    <div
                        className="testimonial-content"
                        key={testimonialAnimKey}
                    >
                        <blockquote>
                            {testimonials[testimonialIndex].quote}
                        </blockquote>
                        <strong>
                            {testimonials[testimonialIndex].name}
                        </strong>
                        <span>
                            {testimonials[testimonialIndex].role}
                        </span>
                        <button
                            onClick={previousTestimonial}
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={15} />
                        </button>
                        <button
                            onClick={nextTestimonial}
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            </section>

            {/* =================================================
                TRAINER PROFILE / RESUME MODAL
            ================================================= */}

            {selectedTrainer && (

                <div
                    className="trainer-profile-modal-overlay"
                    onClick={closeProfileModal}
                >

                    <div
                        className="trainer-profile-modal"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >

                        <div className="trainer-profile-modal-header">

                            <div>
                                <span className="resume-modal-kicker">
                                    TRAINER PROFILE
                                </span>
                                <h2>
                                    {safeString(
                                        selectedTrainer?.name ||
                                        selectedTrainer?.fullName ||
                                        "Trainer"
                                    )}
                                </h2>
                            </div>

                            <button
                                className="trainer-profile-close"
                                onClick={closeProfileModal}
                                aria-label="Close profile"
                            >
                                <X size={19} />
                            </button>

                        </div>

                        {profileLoading ? (

                            <div className="resume-modal-loading">
                                <div className="resume-spinner" />
                                <h3>Loading profile</h3>
                                <p>
                                    Fetching trainer details, please wait...
                                </p>
                            </div>

                        ) : (

                            <div className="resume-document">

                                <div className="resume-header">

                                    {profileImage ? (

                                        <div className="resume-profile-photo-wrap resume-avatar-large">
                                            <img
                                                className="resume-profile-photo"
                                                src={profileImage}
                                                alt={safeString(
                                                    selectedTrainer?.name ||
                                                    selectedTrainer?.fullName ||
                                                    "Trainer"
                                                )}
                                                onError={() => {
                                                    if (profileImage) {
                                                        try {
                                                            URL.revokeObjectURL(
                                                                profileImage
                                                            );
                                                        } catch (error) {
                                                            // Ignore cleanup errors
                                                        }
                                                    }
                                                    setProfileImage(null);
                                                }}
                                            />
                                        </div>

                                    ) : (

                                        <div className="resume-avatar-large">
                                            {getInitials(
                                                selectedTrainer?.name ||
                                                selectedTrainer?.fullName
                                            )}
                                        </div>

                                    )}

                                    <div className="resume-header-main">

                                        <h1>
                                            {safeString(
                                                selectedTrainer?.name ||
                                                selectedTrainer?.fullName ||
                                                "Trainer"
                                            )}
                                        </h1>

                                        <h3>
                                            {safeString(
                                                selectedTrainer?.designation ||
                                                selectedTrainer?.title ||
                                                "Professional Trainer"
                                            )}
                                        </h3>

                                        <div className="resume-contact-grid">

                                            <span>
                                                <MapPin
                                                    size={13}
                                                    style={{
                                                        verticalAlign: "-2px",
                                                        marginRight: "4px",
                                                    }}
                                                />
                                                {getLocation(selectedTrainer)}
                                            </span>

                                            {selectedTrainer?.email && (
                                                <span>
                                                    <Mail
                                                        size={13}
                                                        style={{
                                                            verticalAlign: "-2px",
                                                            marginRight: "4px",
                                                        }}
                                                    />
                                                    {safeString(selectedTrainer.email)}
                                                </span>
                                            )}

                                            {(selectedTrainer?.phone ||
                                                selectedTrainer?.mobile) && (
                                                <span>
                                                    <Phone
                                                        size={13}
                                                        style={{
                                                            verticalAlign: "-2px",
                                                            marginRight: "4px",
                                                        }}
                                                    />
                                                    {safeString(
                                                        selectedTrainer.phone ||
                                                        selectedTrainer.mobile
                                                    )}
                                                </span>
                                            )}

                                        </div>

                                    </div>

                                    {selectedTrainer?.status === "APPROVED" && (

                                        <span className="resume-status">
                                            <CheckCircle2 size={14} />
                                            Verified
                                        </span>

                                    )}

                                </div>

                                <div className="resume-body">

                                    <div className="resume-main-column">

                                        <div className="resume-section">

                                            <div className="resume-section-title">
                                                <span>01</span>
                                                <h3>Professional Summary</h3>
                                            </div>

                                            {resumeSummary ? (
                                                <p className="resume-summary">
                                                    {resumeSummary}
                                                </p>
                                            ) : (
                                                <p className="resume-empty-section">
                                                    This trainer has not added
                                                    a professional summary yet.
                                                </p>
                                            )}

                                        </div>

                                        <div className="resume-section">

                                            <div className="resume-section-title">
                                                <span>02</span>
                                                <h3>Experience</h3>
                                            </div>

                                            {resumeExperience.length > 0 ? (

                                                <div className="resume-timeline">

                                                    {resumeExperience.map(
                                                        (exp, index) => (

                                                            <div
                                                                className="resume-timeline-item"
                                                                key={index}
                                                            >
                                                                <span className="resume-timeline-dot" />

                                                                <div className="resume-experience-card">

                                                                    <h4>
                                                                        {safeString(
                                                                            exp?.role ||
                                                                            exp?.designation
                                                                        )}
                                                                    </h4>

                                                                    <strong>
                                                                        {safeString(
                                                                            exp?.company ||
                                                                            exp?.organization
                                                                        )}
                                                                    </strong>

                                                                    {exp?.duration && (
                                                                        <span>
                                                                            {safeString(exp.duration)}
                                                                        </span>
                                                                    )}

                                                                    {exp?.description && (
                                                                        <p>
                                                                            {safeString(exp.description)}
                                                                        </p>
                                                                    )}

                                                                </div>

                                                            </div>

                                                        )
                                                    )}

                                                </div>

                                            ) : (

                                                <p className="resume-empty-section">
                                                    No work experience has
                                                    been added yet.
                                                </p>

                                            )}

                                        </div>

                                        <div className="resume-section">

                                            <div className="resume-section-title">
                                                <span>03</span>
                                                <h3>Education</h3>
                                            </div>

                                            {resumeEducation.length > 0 ? (

                                                <div className="resume-education-list">

                                                    {resumeEducation.map(
                                                        (edu, index) => (

                                                            <div
                                                                className="resume-education-card"
                                                                key={index}
                                                            >

                                                                <div className="resume-education-icon">
                                                                    <GraduationCap size={19} />
                                                                </div>

                                                                <div>

                                                                    <h4>
                                                                        {safeString(
                                                                            edu?.degree ||
                                                                            edu?.qualification
                                                                        )}
                                                                    </h4>

                                                                    <strong>
                                                                        {safeString(
                                                                            edu?.institution ||
                                                                            edu?.university
                                                                        )}
                                                                    </strong>

                                                                    {edu?.year && (
                                                                        <span>
                                                                            {safeString(edu.year)}
                                                                        </span>
                                                                    )}

                                                                </div>

                                                            </div>

                                                        )
                                                    )}

                                                </div>

                                            ) : (

                                                <p className="resume-empty-section">
                                                    No education details
                                                    have been added yet.
                                                </p>

                                            )}

                                        </div>

                                    </div>

                                    <div className="resume-side-column">

                                        <div className="resume-side-card">

                                            <h3>Quick Facts</h3>

                                            <div className="resume-fact">
                                                <span>Experience</span>
                                                <strong>
                                                    {getExperience(selectedTrainer) ||
                                                        "Not specified"}
                                                </strong>
                                            </div>

                                            <div className="resume-fact">
                                                <span>Location</span>
                                                <strong>
                                                    {getLocation(selectedTrainer)}
                                                </strong>
                                            </div>

                                            <div className="resume-fact">
                                                <span>Commercial Rate</span>
                                                <strong>
                                                    {getTrainerRate(selectedTrainer) > 0
                                                        ? `â‚¹${getTrainerRate(
                                                              selectedTrainer
                                                          )} / day`
                                                        : "On request"}
                                                </strong>
                                            </div>

                                            <div className="resume-fact">
                                                <span>Status</span>
                                                <strong>
                                                    {selectedTrainer?.status ===
                                                    "APPROVED"
                                                        ? "Verified"
                                                        : "Pending Review"}
                                                </strong>
                                            </div>

                                        </div>

                                        <div className="resume-side-card">

                                            <h3>Skills</h3>

                                            {resumeSkills.length > 0 ? (

                                                <div className="resume-skills-large">
                                                    {resumeSkills.map((skill) => (
                                                        <span key={skill}>
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>

                                            ) : (

                                                <p className="resume-side-text">
                                                    No skills listed yet.
                                                </p>

                                            )}

                                        </div>

                                    </div>

                                </div>

                                <div className="resume-footer">

                                    <span>
                                        Interested in this trainer?
                                        Download the full resume.
                                    </span>

                                    {/* <button
                                        onClick={() =>
                                            downloadResume(selectedTrainer)
                                        }
                                    >
                                        <Download size={15} />
                                        Download Resume
                                    </button> */}

                                </div>

                            </div>

                        )}

                    </div>

                </div>

            )}

            

        </main>
        

    );

}


export default Home;