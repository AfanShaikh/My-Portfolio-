
import axios from "axios";
import authService from "./authService";

// PHP Projects API URL
const API_URL = `${import.meta.env.VITE_API_BASE_URL}/routes/projects.php`;

// Axios instance
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

// Get published projects (public)
const getPublishedProjects = async () => {
    const response = await api.get("");

    return response.data;
};

// Get all projects (admin only)
const getAllProjects = async () => {
    const response = await api.get("", {
        params: {
            action: "all"
        }
    });

    return response.data;
};

// Create a project (admin only)
const createProject = async (projectData) => {
    const csrfToken = await authService.getCsrfToken();

    const response = await api.post("", {
        ...projectData,
        csrfToken
    });

    return response.data;
};

// Update a project (admin only)
const updateProject = async (id, projectData) => {
    const csrfToken = await authService.getCsrfToken();

    const response = await api.put("", {
        ...projectData,
        csrfToken
    }, {
        params: {
            id
        }
    });

    return response.data;
};

// Delete a project (admin only)
const deleteProject = async (id) => {
    const csrfToken = await authService.getCsrfToken();

    const response = await api.delete("", {
        params: {
            id
        },
        data: {
            csrfToken
        }
    });

    return response.data;
};

const projectService = {
    getPublishedProjects,
    getAllProjects,
    createProject,
    updateProject,
    deleteProject
};

export default projectService;
