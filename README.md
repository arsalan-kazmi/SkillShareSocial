# SkillShare Social

> A student-focused social networking and collaboration platform designed to help engineering and university students showcase their skills, projects, achievements, and learning journey while discovering peers and collaborating through shared interests and technical skills.

## Overview

**SkillShare Social** is a full-stack social platform built for students and aspiring developers. It combines social networking, profile and skill management, content sharing, real-time communication, and AI/ML-powered features into a single platform.

Unlike professional networking platforms designed primarily for experienced professionals, SkillShare Social focuses on the student and early-career community. Users can build technical profiles, showcase projects and achievements, interact with other users, and discover potential collaborators based on their skills.

The system consists of three major components:

* **Frontend** — React-based user interface built with Vite.
* **Backend** — Node.js and Express REST API with MongoDB/Mongoose integration.
* **AI/ML Service** — Python/FastAPI service providing skill extraction and skill-based user matching.

---

## Key Features

### 👤 User Profiles

Users can create and maintain profiles containing information such as:

* Name and profile information
* Professional headline
* Location
* Technical skills
* Profile picture
* Projects and achievements

### 📱 Social Interaction

The platform provides social networking functionality for students, including:

* Creating and sharing posts
* Likes
* Comments
* Saved content
* User interaction
* Social feeds

### 💬 Real-Time Communication

The application uses **Socket.IO** for real-time communication, enabling users to interact through real-time messaging functionality.

### 📁 Project & Achievement Showcase

Users can present their technical work and achievements through their profiles and shared content, helping them build a student-oriented professional portfolio.

### 🤝 Skill-Based User Matching

The platform includes an ML-powered recommendation system that identifies users with similar technical skills.

Users are represented as binary skill vectors and **cosine similarity** is used to calculate similarity between users.

The matching service returns:

* Matching users
* Match score
* Common skills
* User profile information

### 🧠 AI Skill Extraction

The ML service contains a fine-tuned **DistilBERT token-classification model** for extracting skills/knowledge entities from text such as resumes.

The model uses the following token labels:

| Label | Meaning                |
| ----- | ---------------------- |
| `O`   | Outside an entity      |
| `B`   | Beginning of an entity |
| `I`   | Inside an entity       |

The model configuration is based on `DistilBertForTokenClassification` with three labels: `O`, `B`, and `I`.

### 📄 Resume / Text Skill Analysis

The ML service exposes an `/extract-skills` endpoint that:

1. Receives text.
2. Passes the text through the trained token-classification model.
3. Extracts predicted entities.
4. Performs additional matching against a predefined technology dictionary.
5. Combines the results.
6. Returns a sorted list of detected skills.

The technology dictionary currently includes technologies such as:

* React
* Next.js
* Node.js
* Express
* MongoDB
* Docker
* AWS
* TypeScript
* JavaScript
* Python
* Java
* Kubernetes
* Tailwind
* Redux
* MySQL
* PostgreSQL
* Firebase
* Git
* GitHub

---

# System Architecture

```text
                         ┌─────────────────────────┐
                         │       React Client      │
                         │       Vite + React      │
                         └────────────┬────────────┘
                                      │
                           HTTP / REST │ Socket.IO
                                      │
                                      ▼
                         ┌─────────────────────────┐
                         │     Node.js Server      │
                         │   Express.js + APIs     │
                         └───────┬─────────┬───────┘
                                 │         │
                         MongoDB │         │ AI/ML Requests
                                 │         │
                                 ▼         ▼
                     ┌───────────────┐   ┌────────────────────┐
                     │    MongoDB    │   │   Python ML Service│
                     │   Mongoose    │   │ FastAPI + Transformers
                     └───────────────┘   └──────────┬─────────┘
                                                     │
                              ┌──────────────────────┴────────────┐
                              │                                   │
                              ▼                                   ▼
                    DistilBERT Skill Model              Skill Matching
                    Token Classification                Cosine Similarity
```

---

# Technology Stack

## Frontend

The frontend is implemented using React and Vite.

| Technology       | Purpose                         |
| ---------------- | ------------------------------- |
| React 19         | UI development                  |
| Vite             | Frontend build and development  |
| React Router     | Client-side routing             |
| Material UI      | UI components                   |
| Tailwind CSS     | Styling                         |
| Axios            | HTTP communication              |
| Socket.IO Client | Real-time communication         |
| Framer Motion    | UI animations                   |
| Day.js           | Date handling                   |
| jsPDF            | PDF generation                  |
| html2canvas      | HTML-to-image/PDF functionality |
| React Hot Toast  | Notifications                   |

The repository's client configuration confirms React 19, Vite, React Router, Material UI, Tailwind CSS, Axios, Socket.IO Client and the other listed dependencies.

## Backend

| Technology        | Purpose                    |
| ----------------- | -------------------------- |
| Node.js           | Server-side runtime        |
| Express.js        | REST API framework         |
| MongoDB           | Database                   |
| Mongoose          | MongoDB ODM                |
| JWT               | Authentication             |
| bcryptjs          | Password hashing           |
| Axios             | External/API communication |
| Multer            | File uploads               |
| Cloudinary        | Media storage              |
| Socket.IO         | Real-time communication    |
| Nodemailer        | Email functionality        |
| express-validator | Request validation         |
| dotenv            | Environment configuration  |
| pdf-parse         | PDF processing             |

The backend package configuration confirms Express 5, Mongoose, JWT, bcryptjs, Cloudinary, Multer, Socket.IO, Nodemailer and the other dependencies listed above.

## AI / Machine Learning

| Technology                | Purpose                          |
| ------------------------- | -------------------------------- |
| Python                    | ML service                       |
| FastAPI                   | ML API                           |
| Uvicorn                   | ASGI server                      |
| Hugging Face Transformers | Transformer model implementation |
| DistilBERT                | Skill/entity extraction          |
| PyTorch                   | Model execution/training         |
| Hugging Face Datasets     | Dataset loading                  |
| Pandas                    | Dataset processing               |
| scikit-learn              | Cosine similarity                |
| Joblib                    | ML utility/dependency            |

---

# Machine Learning Pipeline

## 1. Dataset

The skill extraction model is trained using the **SkillSpan dataset** available through Hugging Face:

```text
hf://datasets/jjzha/skillspan/
```

The training code uses:

```text
train.json
dev.json
```

and the dataset exploration code also references:

```text
test.json
```

The dataset contains tokenized text together with skill/knowledge tagging information.

---

## 2. Dataset Exploration

The ML service contains utility scripts for examining the dataset:

```text
explore_dataset.py
inspect_labels.py
inspect_skills.py
```

These scripts are used to:

* Inspect dataset columns
* Examine individual examples
* Inspect token sequences
* Examine skill labels
* Examine knowledge labels
* Identify available token-classification tags

---

## 3. Model

The trained model is based on:

```text
distilbert-base-uncased
```

and is converted into a token-classification model using:

```text
AutoModelForTokenClassification
```

The saved model configuration identifies the architecture as:

```text
DistilBertForTokenClassification
```

with three output labels:

```text
O
B
I
```

The model uses a maximum sequence length of **512 tokens**.

---

## 4. Tokenization and Label Alignment

The training pipeline uses the Hugging Face tokenizer with:

```python
is_split_into_words=True
```

The original word-level labels are aligned with the tokenized representation using the tokenizer's `word_ids()` mapping.

Special tokens receive:

```text
-100
```

so that they are ignored during loss computation.

---

## 5. Training

The training script uses the Hugging Face `Trainer` API.

The configured training parameters include:

```text
Model: distilbert-base-uncased
Learning rate: 2e-5
Training batch size: 8
Evaluation batch size: 8
Epochs: 4
Weight decay: 0.01
Warmup ratio: 0.1
Maximum sequence length: 512
```

The trained model and tokenizer are saved to the model output directory.

---

# Skill Extraction API

The ML service is implemented with FastAPI.

### `POST /extract-skills`

Extracts technical skills from supplied text.

Example request:

```json
{
  "text": "Experienced React developer with Node.js, MongoDB and Docker."
}
```

Example response structure:

```json
{
  "skills": [
    "Docker",
    "MongoDB",
    "Node.js",
    "React"
  ]
}
```

The endpoint combines transformer predictions with a predefined technology dictionary to improve recognition of explicitly listed technologies.

---

# User Matching System

The ML service also implements a skill-based recommendation system.

### `POST /match-users`

Request:

```json
{
  "userId": "USER_ID"
}
```

The matching process is:

```text
User Profiles
      │
      ▼
Extract User Skills
      │
      ▼
Build Global Skill Vocabulary
      │
      ▼
Convert Users into Binary Skill Vectors
      │
      ▼
Calculate Cosine Similarity
      │
      ▼
Rank Users
      │
      ▼
Return Top Matches
```

Each user is represented by a binary vector:

```text
[1, 0, 1, 1, 0, ...]
```

where each position represents whether the user possesses a particular skill.

Cosine similarity is then used to determine how closely two users' skill profiles match.

The service returns up to **5 recommendations** by default, including:

* User ID
* Full name
* Headline
* Location
* Profile picture
* Match score
* Common skills

---

# ML Service Structure

The ML component contains:

```text
ml-service/
│
├── app.py
├── matcher.py
├── skill_utils.py
│
├── train_skill_model.py
├── train_ats_model.py
│
├── explore_dataset.py
├── inspect_labels.py
├── inspect_skills.py
├── test_model.py
│
├── requirements.txt
│
└── model/
    └── skill_model/
        ├── config.json
        ├── tokenizer.json
        ├── tokenizer_config.json
        └── training_args.bin
```

The large model weight file is intentionally not included in the GitHub repository.

---

# Backend Structure

The backend is organized into functional layers:

```text
server/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utilis/
├── uploads/
│
├── server.js
├── package.json
└── package-lock.json
```

The repository currently exposes separate directories for configuration, controllers, middleware, models, routes, utilities and uploads.

---

# Frontend Structure

```text
client/
│
├── public/
├── src/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── .gitignore
```

The frontend is a Vite-based React application with its main source code organized under `src/`.

---

# Installation

## Prerequisites

Install:

* Node.js
* npm
* Python 3.x
* MongoDB / MongoDB Atlas
* Git

---

## 1. Clone the repository

```bash
git clone https://github.com/arsalan-kazmi/SkillShareSocial.git
cd SkillShareSocial
```

---

## 2. Install root dependencies

```bash
npm install
```

The root package currently contains shared dependencies including `lucide-react` and `natural`.

---

## 3. Install frontend dependencies

```bash
cd client
npm install
```

Run the development server:

```bash
npm run dev
```

---

## 4. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

Development mode:

```bash
npm run dev
```

Production/start command:

```bash
npm start
```

The backend package defines `npm run dev` using Nodemon and `npm start` using `node server.js`.

---

# ML Service Setup

Navigate to the ML service:

```bash
cd ml-service
```

Create a virtual environment:

### Windows

```powershell
python -m venv .venv
.venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI service:

```bash
uvicorn app:app --reload
```

The ML service provides the following API endpoints:

```text
POST /extract-skills
POST /match-users
```

---

# Model Setup

The trained model weights are not included in the Git repository because of their large size.

The ML service expects a trained DistilBERT skill model to be available locally.

The repository contains the model configuration and tokenizer metadata, while the large model weight file should be obtained/generated separately.

To train the model from the SkillSpan dataset:

```bash
python train_skill_model.py
```

The training script downloads the SkillSpan dataset through Hugging Face and trains the DistilBERT token-classification model.

---

# Testing the Skill Model

The project includes:

```text
test_model.py
```

which uses the Hugging Face token-classification pipeline.

Example:

```python
from transformers import pipeline

pipe = pipeline(
    "token-classification",
    model="./models/skill_model",
    tokenizer="./models/skill_model",
    aggregation_strategy="simple"
)
```

A sample text containing technologies such as React, Node.js, MongoDB, Docker, AWS, TypeScript and Kubernetes is used for testing.

---

# Environment Variables

Environment variables should be stored locally and **must not be committed to GitHub**.

The ML matching service requires:

```env
MONGO_URI=your_mongodb_connection_string
```

The backend also requires its corresponding environment configuration for database access, authentication, cloud storage, email and other external services used by the application.

Create environment files locally according to the configuration expected by the respective service.

---

# Security

Sensitive information should never be hard-coded into the repository.

Do not commit:

```text
.env
.env.*
API keys
Database credentials
JWT secrets
Cloudinary credentials
OAuth credentials
Private model files
```

The project uses environment variables for sensitive configuration.

---

# Large Files

The trained model weight file is intentionally excluded from the public repository because of its size.

For large model artifacts, consider using:

* Git LFS
* Hugging Face Model Hub
* Cloud object storage
* A release/artifact storage system

rather than committing large binary model files directly to the Git repository.

---

# Important ML Path Note

The supplied ML service currently contains a path difference that should be checked before running the service.

The model files in the supplied ML archive are organized under:

```text
ml-service/model/skill_model/
```

while `app.py` and `test_model.py` reference:

```text
./models/skill_model
```

Before running the ML service, make sure the local model directory matches the path expected by the Python code, or update the model path consistently.

---

# Development Workflow

A typical local development setup is:

### Terminal 1 — Frontend

```bash
cd client
npm run dev
```

### Terminal 2 — Backend

```bash
cd server
npm run dev
```

### Terminal 3 — ML Service

```bash
cd ml-service
uvicorn app:app --reload
```

The frontend communicates with the Node.js backend, while AI/ML-related operations can communicate with the Python FastAPI service.

---

# Project Highlights

### Full-Stack Architecture

The project combines:

```text
React
  +
Node.js / Express
  +
MongoDB
  +
Python / FastAPI
  +
Transformer-based NLP
```

### AI/ML Integration

The project goes beyond conventional CRUD/social functionality by incorporating:

* Transformer-based skill extraction
* Skill-based user recommendation
* NLP token classification
* Cosine similarity
* Automated technical skill identification

### Student-Oriented Networking

The platform is designed around the needs of students and early-career developers, emphasizing:

* Technical skills
* Projects
* Achievements
* Peer discovery
* Collaboration
* Social interaction
* Learning-oriented networking

---

# Future Enhancements

Potential extensions include:

* More advanced semantic user matching
* Resume scoring and ATS analysis
* AI-powered mentoring
* Improved skill normalization
* Skill taxonomy integration
* Personalized learning recommendations
* More advanced recommendation algorithms
* Deployment of the ML service as an independent production service
* Dedicated model hosting for large model artifacts

---

# Repository

**GitHub:**
https://github.com/arsalan-kazmi/SkillShareSocial

---

# License

License information has not been specified in the current repository. Add an appropriate license file if the project is intended for public distribution.

---

## Author

**Arsalan Kazmi**

GitHub:
https://github.com/arsalan-kazmi
