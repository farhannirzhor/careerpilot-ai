import client from '../api/client';

/**
 * POST /api/v1/resume
 * Body: { title, summary?, education?, experience?, skills?, projects?, certifications?, languages? }
 * Response: { success, message, data: Resume }
 */
export const createResume = async (resumeData) => {
  const { data } = await client.post('/resume', resumeData);
  return data;
};

/**
 * GET /api/v1/resume
 * Response: { success, message, data: Resume }
 */
export const getResume = async () => {
  const { data } = await client.get('/resume');
  return data;
};

/**
 * PUT /api/v1/resume
 * Body: partial resume fields
 * Response: { success, message, data: Resume }
 */
export const updateResume = async (resumeData) => {
  const { data } = await client.put('/resume', resumeData);
  return data;
};

/**
 * DELETE /api/v1/resume
 * Response: { success, message }
 */
export const deleteResume = async () => {
  const { data } = await client.delete('/resume');
  return data;
};

/**
 * POST /api/v1/resume/upload
 * Body: FormData { resume: File } — PDF only, max 5MB
 * Response: { success, message, data: Resume }
 */
export const uploadResumePDF = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);
  const { data } = await client.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

/**
 * GET /api/v1/resume/text
 * Response: { success, message, data: string }
 */
export const getResumeText = async () => {
  const { data } = await client.get('/resume/text');
  return data;
};
