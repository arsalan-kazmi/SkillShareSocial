import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Paper,
  Stack,
  Typography,
  Box,
  Chip,
  Link as MuiLink,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useAuth } from "../context/AuthContext";
import projectService from "../services/projectService";

export default function Projects() {
  const { user, getUserProfile, updateUser } = useAuth();

  const [form, setForm] = useState({
    title: "",
    description: "",
    technologies: "",
    link: "",
    startDate: null,
    endDate: null,
    photos: [],
    zipFile: null,
  });

  const [projects, setProjects] = useState([]);
  const [_openDialog, setOpenDialog] = useState(false);
  const [_selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const profile = await getUserProfile();
      if (profile && profile.projects) {
        setProjects(profile.projects);
      }
    };
    fetchProjects();
  }, [getUserProfile]);

  const handleSubmit = async () => {
    if (!form.title || !form.description) {
      alert("Please fill in all required fields");
      return;
    }

    if (!user || !user._id) {
      alert("User authentication error. Please log in again.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("technologies", form.technologies);
      formData.append("link", form.link);
      
      if (form.startDate) {
        formData.append("startDate", form.startDate.toISOString());
      }
      if (form.endDate) {
        formData.append("endDate", form.endDate.toISOString());
      }
      if (form.zipFile) {
        formData.append("zipFile", form.zipFile);
      }

      const res = await projectService.addProject(user._id, formData);
      if (res.success) {
        const updatedProjects = [...projects, res.project];
        setProjects(updatedProjects);
        updateUser({ projects: updatedProjects });
        alert("Project saved successfully");
        setForm({
          title: "",
          description: "",
          technologies: "",
          link: "",
          startDate: null,
          endDate: null,
          photos: [],
          zipFile: null,
        });
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.message || err.error || (typeof err === "string" ? err : JSON.stringify(err));
      alert("Failed to save project: " + errMsg);
    }
  };

  const handleCardClick = (project) => {
    setSelectedProject(project);
    setOpenDialog(true);
  };

  const handleDeleteProject = async (projId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      const res = await projectService.deleteProject(user._id, projId);
      if (res.success) {
        const updatedProjects = projects.filter(p => (p._id || p.id) !== projId);
        setProjects(updatedProjects);
        updateUser({ projects: updatedProjects });
        alert("Project deleted successfully");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete project. Please try again.");
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          p: 4,
          maxWidth: "1000px",
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: 3,
            borderRadius: 4,
            backdropFilter: "blur(12px)",
            bgcolor: "rgba(255, 255, 255, 0.75)",
            boxShadow: "0px 8px 30px rgba(0,0,0,0.08)",
            transition: "all 0.3s ease",
            "&:hover": {
              boxShadow: "0px 12px 40px rgba(0,0,0,0.12)",
            },
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            color="primary"
            align="center"
            sx={{ mb: 2 }}
          >
            Add New Project
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Project Title"
              fullWidth
              size="small"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <TextField
              label="Project Description"
              multiline
              rows={2}
              fullWidth
              size="small"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <TextField
              label="Technologies (comma-separated)"
              fullWidth
              size="small"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            />
            <TextField
              label="Project Link"
              fullWidth
              size="small"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
            />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <DatePicker
                label="Start Date"
                value={form.startDate}
                onChange={(newValue) => setForm({ ...form, startDate: newValue })}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
              <DatePicker
                label="End Date"
                value={form.endDate}
                onChange={(newValue) => setForm({ ...form, endDate: newValue })}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
            </Stack>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              spacing={2}
              sx={{ mt: 1 }}
            >
              <Stack direction="row" spacing={2}>
                <label htmlFor="photo-upload">
                  <Button
                    variant="outlined"
                    size="small"
                    component="span"
                    startIcon={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 20h14v-2H5v2zm7-9v6h2v-6h3l-4-4-4 4h3z" />
                      </svg>
                    }
                    sx={{
                      px: 2,
                      py: 0.6,
                      fontSize: "0.85rem",
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 500,
                      color: "primary.main",
                      borderColor: "primary.main",
                      bgcolor: "rgba(25,118,210,0.04)",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "#fff",
                        borderColor: "primary.main",
                      },
                      cursor: "pointer",
                    }}
                  >
                    Upload Photos
                  </Button>
                  <input
                    id="photo-upload"
                    type="file"
                    hidden
                    multiple
                    accept="image/*"
                    onChange={(e) => setForm({ ...form, photos: Array.from(e.target.files) })}
                  />
                </label>

                <label htmlFor="zip-upload">
                  <Button
                    variant="outlined"
                    size="small"
                    component="span"
                    color="secondary"
                    startIcon={
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
                      </svg>
                    }
                    sx={{
                      px: 2,
                      py: 0.6,
                      fontSize: "0.85rem",
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {form.zipFile ? form.zipFile.name.substring(0, 15) + (form.zipFile.name.length > 15 ? "..." : "") : "Upload ZIP"}
                  </Button>
                  <input
                    id="zip-upload"
                    type="file"
                    hidden
                    accept=".zip"
                    onChange={(e) => setForm({ ...form, zipFile: e.target.files[0] })}
                  />
                </label>
              </Stack>

              <Stack direction="row" spacing={1.5}>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    px: 2,
                    py: 0.6,
                    fontSize: "0.85rem",
                    borderRadius: 2,
                    textTransform: "none",
                  }}
                  onClick={() =>
                    setForm({
                      title: "",
                      description: "",
                      technologies: "",
                      link: "",
                      startDate: null,
                      endDate: null,
                      photos: [],
                      zipFile: null,
                    })
                  }
                >
                  Clear
                </Button>

                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    px: 2.5,
                    py: 0.6,
                    fontSize: "0.85rem",
                    borderRadius: 2,
                    textTransform: "none",
                  }}
                  onClick={handleSubmit}
                >
                  Save Project
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Paper>
{projects.map((proj, index) => (
  <Paper
    key={proj.id || index}
    onClick={() => handleCardClick(proj)}
    elevation={4}
    sx={{
      borderRadius: 3,
      p: 3,
      cursor: "pointer",
      overflow: "hidden",
      transition: "all 0.3s ease",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0px 10px 30px rgba(0,0,0,0.1)",
      },
    }}
  >
    <Box
      sx={{
        background:
          "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
        borderRadius: 2,
        p: 2,
        mb: 2,
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>
        <Typography variant="h6" fontWeight="bold">
          {proj.title}
        </Typography>

        {(proj.startDate || proj.endDate) && (
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            📅{" "}
            {proj.startDate
              ? dayjs(proj.startDate).format("MMM YYYY")
              : "—"}{" "}
            –{" "}
            {proj.endDate
              ? dayjs(proj.endDate).format("MMM YYYY")
              : "—"}
          </Typography>
        )}
      </Box>

      <Button
        variant="text"
        size="small"
        color="inherit"
        onClick={(e) => {
          e.stopPropagation();
          handleDeleteProject(proj._id || proj.id);
        }}
        sx={{
          minWidth: "auto",
          p: 0.5,
          color: "rgba(255, 255, 255, 0.8)",
          "&:hover": {
            color: "#ffcdd2",
            bgcolor: "rgba(255,255,255,0.08)",
          },
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
        </svg>
      </Button>
    </Box>

    <Typography variant="body2" color="text.secondary" mb={2}>
      {proj.description?.length > 180
        ? proj.description.slice(0, 180) + "..."
        : proj.description}
    </Typography>

    {proj.technologies && (
      <Stack direction="row" flexWrap="wrap" gap={1} mb={2}>
        {(Array.isArray(proj.technologies) 
          ? proj.technologies 
          : proj.technologies.split(",")
        ).map((tech, i) => (
          <Chip
            key={i}
            label={tech.trim()}
            color="primary"
            size="small"
            sx={{
              borderRadius: 1,
              fontSize: "0.75rem",
            }}
          />
        ))}
      </Stack>
    )}

    <Stack direction="row" spacing={2}>
      {proj.link && (
        <MuiLink
          href={proj.link}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          color="primary"
          fontWeight="medium"
        >
          View Project →
        </MuiLink>
      )}

      {proj.zipUrl && (
        <MuiLink
          href={proj.zipUrl}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          color="secondary"
          fontWeight="medium"
        >
          Download Code (ZIP) 📦
        </MuiLink>
      )}
    </Stack>
  </Paper>
))}
      </Box>
    </LocalizationProvider>
  );
}
