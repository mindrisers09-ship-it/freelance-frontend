
import axios from "axios";

const API_URL = "https://freelance.certedtechnologies.com/api/partners";
const COMPANY_API_URL = "https://freelance.certedtechnologies.com/api/company-details";
const SUBSCRIPTION_PURCHASE_API_URL =
  "https://freelance.certedtechnologies.com/api/subscription-purchases";

// =====================================================
// AUTH CONFIG
// Sends the currently logged-in user's JWT when available.
// =====================================================
const getAuthConfig = () => {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  };
};

// =====================================================
// GET ALL PARTNERS
// GET /api/partners/all
// =====================================================
export const getAllPartners = () => {
  return axios.get(`${API_URL}/all`);
};

// =====================================================
// SAVE PARTNER
// POST /api/partners/save
// =====================================================
export const savePartner = (data) => {
  return axios.post(`${API_URL}/save`, {
    companyName: data.companyName,
    companyType: data.companyType,
    website: data.website,

    gst: data.gst || null,
    pan: data.pan || null,

    name: data.name,
    designation: data.designation,

    mobile: data.mobile,
    email: data.email || null,

    state: data.state,
    city: data.city,
    address: data.address,
    pincode: data.pincode,

    remark: data.remark || null,
  });
};

// =====================================================
// DELETE PARTNER
// DELETE /api/partners/{id}
// =====================================================
export const deletePartner = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

// =====================================================
// UPDATE PARTNER STATUS
// PUT /api/partners/{id}/status
// =====================================================

// =====================================================
// UPDATE PARTNER STATUS
// PUT /api/partners/{id}/status
// Sends JWT token
// =====================================================

export const updatePartnerStatus = (id, status, reason) => {
  if (!id) {
    throw new Error("Partner ID is required");
  }

  if (!status || !status.trim()) {
    throw new Error("Partner status is required");
  }

  if (!reason || !reason.trim()) {
    throw new Error("Please enter a reason for the status change");
  }

  return axios.put(
    `${API_URL}/${id}/status`,
    {
      status: status.trim().toUpperCase(),
      reason: reason.trim(),
    },
    getAuthConfig()
  );
};


// =====================================================
// GET COMPANY DETAILS BY PARTNER ID
// GET /api/company-details/partner/{partnerId}
// Sends JWT
// =====================================================
export const getCompanyDetailsByPartnerId = (partnerId) => {
  if (!partnerId) {
    throw new Error("Partner ID is required");
  }

  return axios.get(
    `${COMPANY_API_URL}/partner/${partnerId}`,
    getAuthConfig()
  );
};

// =====================================================
// UPDATE COMPANY VERIFICATION STATUS
// PUT /api/company-details/partner/{partnerId}/verification
// Sends JWT
// Body: { status, remark }
// =====================================================
export const updateCompanyVerificationStatus = (partnerId, data) => {
  if (!partnerId) {
    throw new Error("Partner ID is required");
  }

  return axios.put(
    `${COMPANY_API_URL}/partner/${partnerId}/verification`,
    {
      status: data.status,
      remark: data.remark || null,
    },
    getAuthConfig()
  );
};


//for function of update


// GET PARTNER BY ID
export const getPartnerById = (id) => {
    if (!id) {
        throw new Error("Partner ID is required");
    }

    return axios.get(
        `${API_URL}/${id}`,
        getAuthConfig()
    );
};

// UPDATE PARTNER
export const updatePartner = (id, data) => {
    if (!id) {
        throw new Error("Partner ID is required");
    }

    return axios.put(
        `${API_URL}/${id}`,
        data,
        getAuthConfig()
    );
};

// =====================================================
// GET SUBSCRIPTION DETAILS BY PARTNER ID
// GET /api/subscriptions/partner/{partnerId}
// =====================================================
export const getSubscriptionDetailsByPartnerId = (partnerId) => {
  return axios.get(
    `https://freelance.certedtechnologies.com/api/subscriptions/partner/${partnerId}`
  );
};

// =====================================================
// GET ACTIVE FEATURE USAGE
// =====================================================
export const getActiveFeatureUsage = (
  userId,
  userType,
  featureCode
) => {
  return axios.get(
    "https://freelance.certedtechnologies.com/api/subscription-usage/active",
    {
      params: {
        userId,
        userType,
        featureCode,
      },
    }
  );
};

// =====================================================
// GET PARTNER SUBSCRIPTIONS
// GET /api/subscription-purchases/partner/{partnerId}
// =====================================================
export const getPartnerSubscriptions = (partnerId) => {
  if (!partnerId) {
    throw new Error("Partner ID is required");
  }

  return axios.get(
    `${SUBSCRIPTION_PURCHASE_API_URL}/partner/${partnerId}`
  );
};

// =====================================================
// GET ACTIVE PARTNER SUBSCRIPTION
// GET /api/subscription-purchases/user/{partnerId}/active
// =====================================================
export const getActivePartnerSubscription = (partnerId) => {
  return axios.get(
    `${SUBSCRIPTION_PURCHASE_API_URL}/user/${partnerId}/active`
  );
};
