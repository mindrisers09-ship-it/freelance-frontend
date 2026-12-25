import React from "react";

function PartnerPage({
    title,
    subtitle,
    icon = "📋",
    children
}) {

    return (

        <div
            style={{
                padding: "25px",
                background: "#f8fafc",
                minHeight: "100vh"
            }}
        >

            {/* HEADER */}

            <div
                style={{
                    background: "#ffffff",
                    padding: "22px 25px",
                    borderRadius: "12px",
                    marginBottom: "20px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
                }}
            >

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px"
                    }}
                >

                    <div
                        style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "10px",
                            background: "#eff6ff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "24px"
                        }}
                    >
                        {icon}
                    </div>

                    <div>

                        <h2
                            style={{
                                margin: 0,
                                fontSize: "22px",
                                color: "#0f172a"
                            }}
                        >
                            {title}
                        </h2>

                        <p
                            style={{
                                margin: "5px 0 0",
                                color: "#64748b",
                                fontSize: "13px"
                            }}
                        >
                            {subtitle}
                        </p>

                    </div>

                </div>

            </div>


            {/* CONTENT */}

            <div
                style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    padding: "25px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
                }}
            >

                {children}

            </div>

        </div>

    );

}

export default PartnerPage;