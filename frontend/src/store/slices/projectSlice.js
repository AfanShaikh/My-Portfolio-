import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import projectService from "../../services/projectService";

// Extract a useful error message from API responses
const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong. Please try again."
  );
};

// Fetch published projects (public)
export const fetchPublishedProjects = createAsyncThunk(
  "projects/fetchPublished",
  async (_, { rejectWithValue }) => {
    try {
      return await projectService.getPublishedProjects();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Fetch all projects (admin)
export const fetchAllProjects = createAsyncThunk(
  "projects/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await projectService.getAllProjects();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Create a project (admin)
export const createProject = createAsyncThunk(
  "projects/create",
  async (projectData, { rejectWithValue }) => {
    try {
      return await projectService.createProject(projectData);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Update a project (admin)
export const updateProject = createAsyncThunk(
  "projects/update",
  async ({ id, projectData }, { rejectWithValue }) => {
    try {
      return await projectService.updateProject(id, projectData);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Delete a project (admin)
export const deleteProject = createAsyncThunk(
  "projects/delete",
  async (id, { rejectWithValue }) => {
    try {
      return await projectService.deleteProject(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Initial projects state
const initialState = {
  publicProjects: [],
  adminProjects: [],
  loading: false,
  error: null,
  message: null,
};

const projectSlice = createSlice({
  name: "projects",
  initialState,

  reducers: {
    clearProjectMessages: (state) => {
      state.error = null;
      state.message = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch published projects
      .addCase(fetchPublishedProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPublishedProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.publicProjects = action.payload.projects;
      })
      .addCase(fetchPublishedProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch all projects
      .addCase(fetchAllProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.adminProjects = action.payload.projects;
      })
      .addCase(fetchAllProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create project
      .addCase(createProject.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(createProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update project
      .addCase(updateProject.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete project
      .addCase(deleteProject.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearProjectMessages } = projectSlice.actions;

export default projectSlice.reducer;
