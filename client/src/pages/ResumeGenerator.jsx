import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Container,
    Paper,
    Grid,
    Chip,
    LinearProgress,
    Divider
} from '@mui/material';

import {
    Upload,
    FileText,
    Award,
    Brain,
    CheckCircle,
    AlertTriangle
} from 'lucide-react';

const API = "http://localhost:5000/api";

const ResumeGenerator = () => {

    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileUpload = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.type !== "application/pdf") {
            toast.error("Only PDF resumes are supported.");
            return;
        }

        setResumeFile(file);
        setResult(null);
    };

    const analyzeResume = async () => {

        if (!resumeFile) {
            toast.error("Please upload a resume.");
            return;
        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append(
                "resume",
                resumeFile
            );

            const token = localStorage.getItem("authToken");

            const { data } = await axios.post(
                `${API}/ai/resume-analyze`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setResult(data);

            toast.success(
                "Resume analyzed successfully!"
            );

        } catch (error) {

            console.log("FULL ERROR:", error);
            console.log("RESPONSE:", error?.response);
            console.log("DATA:", error?.response?.data);

            alert(
                JSON.stringify(
                    error?.response?.data ||
                    error.message,
                    null,
                    2
                )
            );

            toast.error(
                error?.response?.data?.error ||
                error.message ||
                "Failed to analyze resume."
            );

        } finally {

            setLoading(false);

        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return "#22c55e";
        if (score >= 60) return "#f59e0b";
        return "#ef4444";
    };

    const getScoreLabel = (score) => {
        if (score >= 80) return "Excellent";
        if (score >= 60) return "Average";
        return "Needs Improvement";
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>

            <Grid container spacing={4}>

                {/* LEFT PANEL */}

                <Grid item xs={12} md={4}>

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            border: "1px solid #e5e7eb",
                            position: "sticky",
                            top: 100
                        }}
                    >

                        <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={3}
                        >
                            <Brain color="#ee9917" />
                            <Typography
                                variant="h6"
                                fontWeight="bold"
                            >
                                Resume Analyzer
                            </Typography>
                        </Box>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            mb={3}
                        >
                            Upload your resume and get:
                        </Typography>

                        <ul
                            style={{
                                paddingLeft: "20px",
                                marginBottom: "25px"
                            }}
                        >
                            <li>ATS Score</li>
                            <li>Skills Extraction</li>
                            <li>Certification Detection</li>
                            <li>Improvement Suggestions</li>
                        </ul>

                        <Button
                            component="label"
                            fullWidth
                            variant="outlined"
                            startIcon={<Upload size={18} />}
                            sx={{
                                mb: 2,
                                borderRadius: 2,
                                py: 1.5
                            }}
                        >
                            Upload Resume

                            <input
                                hidden
                                type="file"
                                accept=".pdf"
                                onChange={handleFileUpload}
                            />
                        </Button>

                        {resumeFile && (
                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    mb: 2,
                                    borderRadius: 2
                                }}
                            >
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                >
                                    <FileText size={18} />
                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                    >
                                        {resumeFile.name}
                                    </Typography>
                                </Box>
                            </Paper>
                        )}

                        <Button
                            fullWidth
                            variant="contained"
                            disabled={!resumeFile || loading}
                            onClick={analyzeResume}
                            sx={{
                                bgcolor: "#111827",
                                py: 1.5,
                                borderRadius: 2,
                                '&:hover': {
                                    bgcolor: "#1f2937"
                                }
                            }}
                        >
                            {loading ? (
                                <>
                                    <CircularProgress
                                        size={18}
                                        sx={{
                                            color: "white",
                                            mr: 1
                                        }}
                                    />
                                    Analyzing...
                                </>
                            ) : (
                                "Analyze Resume"
                            )}
                        </Button>

                    </Paper>

                </Grid>

                {/* RESULTS */}

                <Grid item xs={12} md={8}>

                    {!result && !loading && (

                        <Paper
                            elevation={0}
                            sx={{
                                p: 5,
                                borderRadius: 3,
                                border: "1px solid #e5e7eb",
                                textAlign: "center"
                            }}
                        >
                            <Brain
                                size={80}
                                color="#ee9917"
                            />

                            <Typography
                                variant="h5"
                                fontWeight="bold"
                                mt={2}
                            >
                                Resume Analysis Dashboard
                            </Typography>

                            <Typography
                                color="text.secondary"
                                mt={1}
                            >
                                Upload a resume to view ATS score,
                                skills, certifications and
                                suggestions.
                            </Typography>

                        </Paper>

                    )}

                    {loading && (

                        <Paper
                            elevation={0}
                            sx={{
                                p: 5,
                                borderRadius: 3,
                                border: "1px solid #e5e7eb"
                            }}
                        >

                            <Typography
                                variant="h6"
                                gutterBottom
                            >
                                Analyzing Resume...
                            </Typography>

                            <LinearProgress />

                        </Paper>

                    )}

                    {result && (

                        <Box>

                            {/* ATS SCORE */}

                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    mb: 3,
                                    borderRadius: 3,
                                    border: "1px solid #e5e7eb"
                                }}
                            >

                                <Typography
                                    variant="h5"
                                    fontWeight="bold"
                                    gutterBottom
                                >
                                    ATS Score
                                </Typography>

                                <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={3}
                                >

                                    <Box
                                        sx={{
                                            width: 140,
                                            height: 140,
                                            borderRadius: "50%",
                                            border: `8px solid ${getScoreColor(result.atsScore)}`,
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center"
                                        }}
                                    >
                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {result.atsScore}
                                        </Typography>
                                    </Box>

                                    <Box>

                                        <Typography
                                            variant="h6"
                                            fontWeight="bold"
                                        >
                                            {getScoreLabel(result.atsScore)}
                                        </Typography>

                                        <Typography
                                            color="text.secondary"
                                        >
                                            Applicant Tracking
                                            System compatibility
                                            score.
                                        </Typography>

                                    </Box>

                                </Box>

                            </Paper>

                            {/* SKILLS */}

                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    mb: 3,
                                    borderRadius: 3,
                                    border: "1px solid #e5e7eb"
                                }}
                            >

                                <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                    mb={2}
                                >
                                    <Brain size={20} />
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                    >
                                        Extracted Skills
                                    </Typography>
                                </Box>

                                <Divider sx={{ mb: 3 }} />

                                <Box
                                    display="flex"
                                    gap={1}
                                    flexWrap="wrap"
                                >
                                    {result.skills?.length > 0 ? (
                                        result.skills.map((skill) => (
                                            <Chip
                                                key={skill}
                                                label={skill}
                                                color="primary"
                                            />
                                        ))
                                    ) : (
                                        <Typography>
                                            No skills found.
                                        </Typography>
                                    )}
                                </Box>

                            </Paper>

                            {/* CERTIFICATIONS */}

                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    mb: 3,
                                    borderRadius: 3,
                                    border: "1px solid #e5e7eb"
                                }}
                            >

                                <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                    mb={2}
                                >
                                    <Award size={20} />
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                    >
                                        Certifications
                                    </Typography>
                                </Box>

                                <Divider sx={{ mb: 3 }} />

                                <Box
                                    display="flex"
                                    gap={1}
                                    flexWrap="wrap"
                                >
                                    {result.certifications?.length > 0 ? (
                                        result.certifications.map((cert) => (
                                            <Chip
                                                key={cert}
                                                label={cert}
                                                color="success"
                                            />
                                        ))
                                    ) : (
                                        <Typography>
                                            No certifications detected.
                                        </Typography>
                                    )}
                                </Box>

                            </Paper>

                            {/* SUGGESTIONS */}

                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    borderRadius: 3,
                                    border: "1px solid #e5e7eb"
                                }}
                            >

                                <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                    mb={2}
                                >
                                    <AlertTriangle
                                        size={20}
                                    />
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                    >
                                        Suggestions
                                    </Typography>
                                </Box>

                                <Divider sx={{ mb: 3 }} />

                                {result.suggestions?.length > 0 ? (

                                    result.suggestions.map(
                                        (item, index) => (
                                            <Box
                                                key={index}
                                                display="flex"
                                                alignItems="center"
                                                gap={1}
                                                mb={1}
                                            >
                                                <CheckCircle
                                                    size={16}
                                                    color="#22c55e"
                                                />

                                                <Typography>
                                                    {item}
                                                </Typography>
                                            </Box>
                                        )
                                    )

                                ) : (

                                    <Typography>
                                        Resume looks good.
                                    </Typography>

                                )}

                            </Paper>

                        </Box>

                    )}

                </Grid>

            </Grid>

        </Container>
    );
};

export default ResumeGenerator;