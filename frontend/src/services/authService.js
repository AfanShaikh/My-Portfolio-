
import axios from "axios";

// PHP backend API URL from environment variables
const API_URL = `${import.meta.env.VITE_API_BASE_URL}/routes/auth.php`;

// Axios instance
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

let csrfToken = null;

// Get CSRF token
const getCsrfToken = async () => {
    const response = await api.get("", {
        params: {
            action: "csrf"
        }
    });

    csrfToken = response.data.csrfToken;

    return csrfToken;
};

// Admin Login
const login = async (email, password) => {
    if (!csrfToken) {
        await getCsrfToken();
    }

    const response = await api.post(
        "",
        {
            email,
            password,
            csrfToken
        },
        {
            params: {
                action: "login"
            }
        }
    );

    // Update CSRF token after successful login
    csrfToken = response.data.csrfToken;

    return response.data;
};

// Check current admin session
const getCurrentAdmin = async () => {
    const response = await api.get("", {
        params: {
            action: "me"
        }
    });

    return response.data;
};

// Admin Logout
const logout = async () => {
    if (!csrfToken) {
        await getCsrfToken();
    }

    const response = await api.post(
        "",
        {
            csrfToken
        },
        {
            params: {
                action: "logout"
            }
        }
    );

    csrfToken = null;

    return response.data;
};

const authService = {
    getCsrfToken,
    login,
    getCurrentAdmin,
    logout
};

export default authService;