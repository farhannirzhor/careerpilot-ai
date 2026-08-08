# 🚀 CareerPilot AI

> An AI-powered career assistant that helps users analyze resumes, prepare for interviews, match job opportunities, improve resumes, generate cover letters, and build professional ATS-friendly resumes.

CareerPilot AI combines a modern React frontend with a Node.js/Express backend and locally hosted AI using Ollama and Gemma 3.

The project was built as a personal portfolio project to demonstrate full-stack development, REST API design, authentication, AI/LLM integration, document processing, and PDF generation.

---

<img width="1361" height="868" alt="dashboard1" src="https://github.com/user-attachments/assets/1f383e2d-b7da-4aeb-9479-3dc3f66e343b" />
<img width="1312" height="762" alt="dashboard2" src="https://github.com/user-attachments/assets/bb2d76e2-71f4-4ed0-89a7-d37544f53f04" />


## ✨ Features

### 📄 AI Resume Analysis

Analyze a user's resume using AI and receive:

- Overall resume score
- Resume strengths
- Weaknesses
- Missing skills
- ATS compatibility
- Improvement suggestions

---

### 🎤 AI Interview Preparation

Generate personalized interview questions based on the user's resume.

The system generates questions covering:

- Technical knowledge
- Projects
- HR/behavioral topics

Users can then submit their answers for AI-powered evaluation.

---

### 📊 Interview Feedback

After completing an interview session, CareerPilot AI evaluates the answers and provides:

- Overall score
- Technical knowledge score
- Communication score
- Problem-solving score
- Strengths
- Weaknesses
- Personalized suggestions

---

### 🎯 Job Match Analysis

Paste a job description and let AI compare it with your resume.

The system provides:

- Job match score
- Matched skills
- Missing skills
- Candidate strengths
- Recommendations

---

### 🛠️ Resume Improvement

CareerPilot AI can analyze a job description together with the user's resume and generate:

- Optimized professional summary
- Recommended skills
- Experience improvements
- Project improvements
- ATS keywords
- Recommendations

---

### ✉️ AI Cover Letter Generator

Generate a personalized cover letter based on:

- User's resume
- Target job description

The generated cover letter can be copied and used for job applications.

---

### 🧠 AI Resume Builder

Generate a structured resume using AI.

The resume builder supports:

- Personal information
- Professional summary
- Skills
- Experience
- Education
- Projects
- Certifications
- Languages

---

### 📑 Resume PDF Generator

Generated resume data can be converted into a professionally formatted PDF.

Users can download the generated resume directly from the application.

---

### 🔐 Authentication

The backend includes JWT-based authentication.

Protected features require an authenticated user.

---

## 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │    React Frontend   │
                    │                     │
                    │  Dashboard          │
                    │  Resume Analysis    │
                    │  Interview          │
                    │  Job Match          │
                    │  Resume Builder     │
                    └──────────┬──────────┘
                               │
                         REST API / JWT
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend   │
                    │                     │
                    │ Controllers         │
                    │ Services            │
                    │ Routes              │
                    │ Middleware          │
                    │ Authentication      │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │     AI Service      │
                    │                     │
                    │      Ollama         │
                    │         │           │
                    │      Gemma 3        │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    ▼                     ▼
             Resume Analysis       Career Assistance
             Interview AI          Job Matching
             Resume Builder        Cover Letter
             Feedback              Resume Improvement

                               │
                               ▼
                    ┌─────────────────────┐
                    │   PDF Generator     │
                    │                     │
                    │      PDFKit         │
                    └─────────────────────┘
