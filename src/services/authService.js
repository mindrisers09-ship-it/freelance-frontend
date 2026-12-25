
import axios from "axios";

// const API_URL = "https://freelance.certedtechnologies.com/api/auth";
const API_URL = "https://freelance.certedtechnologies.com/api/auth";
const BASE_URL = "https://freelance.certedtechnologies.com/api";

export const loginUser = async (data) => {
    const requestData = {
        email: data.email?.trim(),
        password: data.password
    };

    return axios.post(`${API_URL}/login`, requestData, {
        headers: {
            "Content-Type": "application/json"
        }
    });
};

export const getAuditHistory = async () => {
    const token = sessionStorage.getItem("token");

    if (!token) {
        throw new Error("Your session has expired. Please login again.");
    }

    return axios.get(`${BASE_URL}/admin/audit-history`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};