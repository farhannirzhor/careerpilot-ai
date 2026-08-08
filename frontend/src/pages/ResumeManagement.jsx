import { useEffect, useRef, useState } from 'react';
import {
  FileText, Upload, Trash2, Plus, CheckCircle2, AlertCircle, File,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import ErrorAlert from '../components/ui/ErrorAlert';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import {
  getResume, createResume, updateResume, deleteResume, uploadResumePDF,
} from '../services/resumeService';
import { getErrorMessage } from '../utils/formatters';

const emptyForm = {
  title: '',
  summary: '',
  skills: '',
};

const ResumeManagement = () => {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [dragover, setDragover] = useState(false);
  const fileInputRef = useRef();

  const fetchResume = async () => {
    setLoading(true);
    try {
      const res = await getResume();
      setResume(res.data);
      setForm({
        title: res.data.title || '',
        summary: res.data.summary || '',
        skills: (res.data.skills || []).join(', '),
      });
    } catch {
      setResume(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchResume(); }, []);

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 4000);
  };

  const handleFormChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const buildPayload = () => ({
    title: form.title.trim(),
    summary: form.summary.trim(),
    skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
  });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Resume title is required.'); return; }
    setSaving(true);
    setError('');
    try {
      if (resume) {
        const res = await updateResume(buildPayload());
        setResume(res.data);
        showSuccess('Resume profile updated successfully!');
      } else {
        const res = await createResume(buildPayload());
        setResume(res.data);
        showSuccess('Resume profile created! Now upload your PDF to unlock AI features.');
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your resume profile? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await deleteResume();
      setResume(null);
      setForm(emptyForm);
      showSuccess('Resume deleted.');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf') { setError('Only PDF files are allowed.'); return; }
    if (file.size > 5 * 1024 * 1024) { setError('File must be under 5MB.'); return; }
    if (!resume) { setError('Please create a resume profile first before uploading a PDF.'); return; }
    setUploading(true);
    setError('');
    try {
      const res = await uploadResumePDF(file);
      setResume(res.data);
      showSuccess('PDF uploaded! AI features are now unlocked.');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragover(false);
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  if (loading) return (
    <DashboardLayout>
      <LoadingSpinner message="Loading your resume..." fullPage />
    </DashboardLayout>
  );

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        <div style={{ marginBottom: 28 }}>
          <h1 className="page-title">My Resume</h1>
          <p className="page-subtitle">Manage your resume profile and upload your PDF for AI analysis</p>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />
        {success && <ErrorAlert message={success} type="success" onDismiss={() => setSuccess('')} />}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: error || success ? 20 : 0 }}>
          {/* Form */}
          <div className="card">
            <h2 className="section-title" style={{ fontSize: '1rem', marginBottom: 20 }}>
              <FileText size={18} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: '#818cf8' }} />
              Resume Profile
            </h2>
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Resume Title *</label>
                <input
                  name="title"
                  className="form-input"
                  placeholder="e.g. Full Stack Developer Resume"
                  value={form.title}
                  onChange={handleFormChange}
                  disabled={saving}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Professional Summary</label>
                <textarea
                  name="summary"
                  className="form-textarea"
                  placeholder="Brief professional summary..."
                  value={form.summary}
                  onChange={handleFormChange}
                  disabled={saving}
                  rows={4}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Skills (comma-separated)</label>
                <input
                  name="skills"
                  className="form-input"
                  placeholder="React, Node.js, Python, SQL..."
                  value={form.skills}
                  onChange={handleFormChange}
                  disabled={saving}
                />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-primary flex-1" disabled={saving}>
                  {saving ? (
                    <><span className="loading-spinner loading-spinner-sm" /> Saving...</>
                  ) : (
                    <><Plus size={16} /> {resume ? 'Update Profile' : 'Create Profile'}</>
                  )}
                </button>
                {resume && (
                  <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
                    {deleting ? <span className="loading-spinner loading-spinner-sm" /> : <Trash2 size={16} />}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Upload Zone */}
          <div className="card">
            <h2 className="section-title" style={{ fontSize: '1rem', marginBottom: 20 }}>
              <Upload size={18} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: '#22d3ee' }} />
              Upload Resume PDF
            </h2>

            {/* PDF Status */}
            {resume?.resumeFile ? (
              <div className="alert alert-success" style={{ marginBottom: 16 }}>
                <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
                <div>
                  <strong>PDF uploaded successfully.</strong>
                  <br />
                  <span style={{ fontSize: '0.75rem' }}>All AI features are unlocked.</span>
                </div>
              </div>
            ) : (
              <div className="alert alert-warning" style={{ marginBottom: 16 }}>
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                <span>No PDF uploaded yet. Upload to unlock AI features.</span>
              </div>
            )}

            {!resume && (
              <div className="alert alert-info" style={{ marginBottom: 16 }}>
                <AlertCircle size={14} style={{ flexShrink: 0 }} />
                <span>Create a resume profile first, then upload your PDF.</span>
              </div>
            )}

            {/* Drop zone */}
            <div
              className={`upload-zone ${dragover ? 'dragover' : ''}`}
              onClick={() => resume && fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
              onDragLeave={() => setDragover(false)}
              onDrop={handleDrop}
              style={{ cursor: resume ? 'pointer' : 'not-allowed', opacity: resume ? 1 : 0.5, minHeight: 180 }}
            >
              {uploading ? (
                <>
                  <span className="loading-spinner" />
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Uploading PDF...</span>
                </>
              ) : (
                <>
                  <File size={36} style={{ color: 'var(--color-primary-light)', opacity: 0.7 }} />
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontWeight: 600, marginBottom: 4 }}>Drop PDF here or click to browse</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>PDF only · Max 5MB</p>
                  </div>
                </>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              style={{ display: 'none' }}
              onChange={(e) => handleFileUpload(e.target.files?.[0])}
            />

            {resume?.resumeFile && (
              <button
                className="btn btn-secondary w-full"
                style={{ marginTop: 12 }}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} /> Replace PDF
              </button>
            )}
          </div>
        </div>

        {/* Skills display */}
        {resume?.skills?.length > 0 && (
          <div className="card" style={{ marginTop: 20 }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 12, color: 'var(--color-text-secondary)' }}>
              Current Skills in Profile
            </h3>
            <div className="tag-list">
              {resume.skills.map((s, i) => (
                <span key={i} className="badge badge-primary">{s}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResumeManagement;
