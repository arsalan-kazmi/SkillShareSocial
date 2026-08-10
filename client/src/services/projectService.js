import api from "./api";

const projectService = {
  addProject: async (userId, formData) => {
    try {
      const response = await api.post(`/users/${userId}/projects`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response;
    } catch (error) {
      console.error("Error adding project:", error);
      throw error;
    }
  },

  deleteProject: async (userId, projId) => {
    try {
      const response = await api.delete(`/users/${userId}/projects/${projId}`);
      return response;
    } catch (error) {
      console.error("Error deleting project:", error);
      throw error;
    }
  }
};

export default projectService;
