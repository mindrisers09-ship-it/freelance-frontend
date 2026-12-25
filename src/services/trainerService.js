
import axios from "axios";

const API_URL = "https://freelance.certedtechnologies.com/api/trainers";

// ==========================================
// SAVE TRAINER + RESUME
// ==========================================

export const saveTrainer = (multipartData) => {

    const token = localStorage.getItem("token");

    return axios.post(
        `${API_URL}/save`,
        multipartData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};


// ==========================================
// GET ALL TRAINERS
// ==========================================

export const getAllTrainer = () => {
    return axios.get(`${API_URL}/all`);
};


export const getApprovedTrainers = () => {
    return axios.get(`${API_URL}/approved`);
};

// ==========================================
// GET TRAINER BY ID (fetch from `trainers` table)
// ==========================================

export const getTrainerById = (id) => {

    const token = localStorage.getItem("token");

    return axios.get(
        `${API_URL}/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};

// ==========================================
// GET TRAINER RESUME
// ==========================================


// Existing API: partner downloads
export const getTrainerResume = (id, partnerUserId) => {
  const token = localStorage.getItem("token");

  return axios.get(`${API_URL}/resume/${id}`, {
    params: { partnerUserId },
    headers: token
      ? { Authorization: `Bearer ${token}` }
      : {},
    responseType: "blob",
  });
};

// New API: trainer downloads their own resume



export const getOwnTrainerResume = (id) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Authentication token not found. Please login again.");
  }

  return axios.get(
    `${API_URL}/${id}/resume-file`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
      responseType: "blob"
    }
  );
};


export const uploadOwnResume = (id, selectedFile) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Authentication token not found. Please login again.");
  }

  const formData = new FormData();
  formData.append("resume", selectedFile);

  return axios.put(
    `${API_URL}/${id}/resume-file`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};


// ==========================================
// DELETE TRAINER
// ==========================================

export const deleteTrainer = (id) => {

    const token = localStorage.getItem("token");

    return axios.delete(
        `${API_URL}/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};


// ==========================================
// UPDATE TRAINER
// ==========================================

export const updateTrainer = (id, data) => {
    return axios.put(
        `https://freelance.certedtechnologies.com/api/trainers/${id}`,
        data,
        {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                ...(localStorage.getItem("token")
                    ? {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                    : {})
            }
        }
    );
};

// ==========================================
// UPDATE TRAINER STATUS
// ==========================================

// ==========================================
// UPDATE TRAINER STATUS
// ==========================================

export const updateTrainerStatus = (id, status, reason = "") => {
    const token = localStorage.getItem("token");

    return axios.put(
        `${API_URL}/${id}/status`,
        {
            status: status,
            reason: reason
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        }
    );
};