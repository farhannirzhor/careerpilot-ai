import client from '../api/client';

/**
 * GET /api/v1/ai/resume-analysis
 * Response: { success, message, data: { overallScore, strengths[], weaknesses[], missingSkills[], atsCompatibility, suggestions[] } }
 */
export const analyzeResume = async () => {
  const { data } = await client.get('/ai/resume-analysis');
  return data;
};

/**
 * GET /api/v1/ai/interview-questions
 * Response: { success, message, data: { questions: string[] } }
 */
export const getInterviewQuestions = async () => {
  const { data } = await client.get('/ai/interview-questions');
  return data;
};

/**
 * POST /api/v1/ai/interview-feedback
 * Body: { answers: [{ question: string, answer: string }] }
 * Response: { success, message, data: { overallScore, technicalKnowledge, communication, problemSolving, strengths[], weaknesses[], suggestions[] } }
 */
export const getInterviewFeedback = async (answers) => {
  const { data } = await client.post('/ai/interview-feedback', { answers });
  return data;
};

/**
 * POST /api/v1/ai/job-match
 * Body: { jobDescription: string }
 * Response: { success, message, data: { matchScore, matchedSkills[], missingSkills[], strengths[], recommendations[] } }
 */
export const analyzeJobMatch = async (jobDescription) => {
  const { data } = await client.post('/ai/job-match', { jobDescription });
  return data;
};

/**
 * POST /api/v1/ai/resume-improvement
 * Body: { jobDescription: string }
 * Response: { success, message, data: { optimizedSummary, recommendedSkills[], experienceImprovements[], projectImprovements[], atsKeywords[], recommendations[] } }
 */
export const improveResume = async (jobDescription) => {
  const { data } = await client.post('/ai/resume-improvement', { jobDescription });
  return data;
};

/**
 * POST /api/v1/ai/cover-letter
 * Body: { jobDescription: string }
 * Response: { success, message, data: { coverLetter: string } }
 */
export const generateCoverLetter = async (jobDescription) => {
  const { data } = await client.post('/ai/cover-letter', { jobDescription });
  return data;
};

/**
 * POST /api/v1/ai/resume-builder
 * Body: raw resume info object (AI enhances it)
 * Response: { success, message, data: { personalInfo, summary, skills[], education[], experience[], projects[], certifications[], languages[] } }
 */
export const generateResume = async (resumeInfo) => {
  const { data } = await client.post('/ai/resume-builder', resumeInfo);
  return data;
};

/**
 * POST /api/v1/ai/resume-pdf
 * Body: { resume: generatedResumeObject }
 * Response: Binary PDF blob (res.download from backend)
 */
export const downloadResumePDF = async (resumeData) => {
  const response = await client.post(
    '/ai/resume-pdf',
    { resume: resumeData },
    { responseType: 'blob' }
  );
  return response.data; // blob
};

/**
 * POST /api/v1/ai/resume-builder-pdf
 * Body: raw resume info object (AI generates + downloads PDF in one step)
 * Response: Binary PDF blob
 */
export const generateAndDownloadResumePDF = async (resumeInfo) => {
  const response = await client.post('/ai/resume-builder-pdf', resumeInfo, {
    responseType: 'blob',
  });
  return response.data; // blob
};
