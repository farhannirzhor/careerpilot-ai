import { useState } from 'react';
import {
  Wand2, Download, Plus, Trash2, ChevronDown, ChevronUp,
  User, BookOpen, Briefcase, FolderOpen, Award, Globe, Sparkles, FileDown,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorAlert from '../components/ui/ErrorAlert';
import { generateResume, downloadResumePDF } from '../services/aiService';
import { getErrorMessage, triggerBlobDownload } from '../utils/formatters';

// Section collapse state
const CollapsibleSection = ({ title, icon: Icon, iconColor, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="builder-section">
      <div className="builder-section-header" onClick={() => setOpen((v) => !v)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon size={17} style={{ color: iconColor }} />
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{title}</span>
        </div>
        {open ? <ChevronUp size={16} style={{ color: 'var(--color-text-muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--color-text-muted)' }} />}
      </div>
      {open && <div className="builder-section-body">{children}</div>}
    </div>
  );
};

const inputStyle = { marginBottom: 10 };

// Mini form group
const FG = ({ label, children }) => (
  <div className="form-group" style={inputStyle}>
    <label className="form-label">{label}</label>
    {children}
  </div>
);

// Resume Preview Component
const ResumePreview = ({ data }) => {
  if (!data) return null;
  const p = data.personalInfo || {};
  return (
    <div style={{
      background: '#fff',
      color: '#111',
      borderRadius: 12,
      padding: 32,
      fontFamily: 'Georgia, serif',
      fontSize: 13,
      lineHeight: 1.6,
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      minHeight: 600,
      overflowY: 'auto',
      maxHeight: '80vh',
    }}>
      {/* Header */}
      <div style={{ borderBottom: '2px solid #6366f1', paddingBottom: 16, marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 4 }}>{p.name || 'Your Name'}</h1>
        <p style={{ fontSize: 11, color: '#555' }}>
          {[p.email, p.phone, p.location].filter(Boolean).join(' · ')}
        </p>
        {(p.linkedin || p.github) && (
          <p style={{ fontSize: 11, color: '#6366f1', marginTop: 2 }}>
            {[p.linkedin, p.github].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 6 }}>Professional Summary</h2>
          <p style={{ fontSize: 12, color: '#333', lineHeight: 1.7 }}>{data.summary}</p>
        </div>
      )}

      {/* Skills */}
      {data.skills?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 6 }}>Skills</h2>
          <p style={{ fontSize: 12, color: '#333' }}>{data.skills.join(' · ')}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 8 }}>Experience</h2>
          {data.experience.map((e, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{e.position || e.title}</div>
              <div style={{ fontSize: 11, color: '#555' }}>{e.company}{e.duration ? ` · ${e.duration}` : ''}</div>
              {e.description && <p style={{ fontSize: 12, color: '#333', marginTop: 4 }}>{e.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {data.projects?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 8 }}>Projects</h2>
          {data.projects.map((p, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{p.name || p.title}</div>
              {p.description && <p style={{ fontSize: 12, color: '#333', marginTop: 2 }}>{p.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 8 }}>Education</h2>
          {data.education.map((e, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{e.degree}</div>
              <div style={{ fontSize: 11, color: '#555' }}>{e.institution}{e.year ? ` · ${e.year}` : ''}</div>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {data.certifications?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 6 }}>Certifications</h2>
          {data.certifications.map((c, i) => (
            <p key={i} style={{ fontSize: 12, color: '#333' }}>• {typeof c === 'object' ? c.name : c}</p>
          ))}
        </div>
      )}

      {/* Languages */}
      {data.languages?.length > 0 && (
        <div>
          <h2 style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6366f1', marginBottom: 6 }}>Languages</h2>
          <p style={{ fontSize: 12, color: '#333' }}>{data.languages.map((l) => typeof l === 'object' ? `${l.language} (${l.proficiency})` : l).join(' · ')}</p>
        </div>
      )}
    </div>
  );
};

// --- Main Component ---
const ResumeBuilder = () => {
  const [step, setStep] = useState('form'); // 'form' | 'preview'
  const [generatedResume, setGeneratedResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  // Form state
  const [personalInfo, setPersonalInfo] = useState({ name: '', email: '', phone: '', location: '', linkedin: '', github: '' });
  const [summary, setSummary] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState([{ position: '', company: '', duration: '', description: '' }]);
  const [education, setEducation] = useState([{ degree: '', institution: '', year: '' }]);
  const [projects, setProjects] = useState([{ name: '', description: '' }]);
  const [certifications, setCertifications] = useState('');
  const [languages, setLanguages] = useState('');

  const updateList = (setter, idx, field, value) => {
    setter((prev) => prev.map((item, i) => i === idx ? { ...item, [field]: value } : item));
  };
  const addItem = (setter, template) => setter((prev) => [...prev, { ...template }]);
  const removeItem = (setter, idx) => setter((prev) => prev.filter((_, i) => i !== idx));

  const buildPayload = () => ({
    personalInfo,
    summary,
    skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
    experience,
    education,
    projects,
    certifications: certifications.split(',').map((c) => c.trim()).filter(Boolean),
    languages: languages.split(',').map((l) => l.trim()).filter(Boolean),
  });

  const handleGenerate = async () => {
    if (!personalInfo.name.trim()) { setError('Please enter your full name.'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await generateResume(buildPayload());
      setGeneratedResume(res.data);
      setStep('preview');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!generatedResume) return;
    setDownloading(true);
    setError('');
    try {
      const blob = await downloadResumePDF(generatedResume);
      triggerBlobDownload(blob, 'resume.pdf');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
          <div>
            <h1 className="page-title">AI Resume Builder</h1>
            <p className="page-subtitle">Build a professional, ATS-optimized resume with AI assistance</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {step === 'preview' && (
              <>
                <button className="btn btn-secondary" onClick={() => setStep('form')}>
                  ← Edit Info
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleDownloadPDF}
                  disabled={downloading}
                >
                  {downloading ? (
                    <><span className="loading-spinner loading-spinner-sm" /> Generating PDF...</>
                  ) : (
                    <><FileDown size={16} /> Download PDF</>
                  )}
                </button>
              </>
            )}
            {step === 'form' && (
              <button
                className="btn btn-primary"
                onClick={handleGenerate}
                disabled={loading}
              >
                {loading ? (
                  <><span className="loading-spinner loading-spinner-sm" /> Building...</>
                ) : (
                  <><Wand2 size={16} /> Build with AI</>
                )}
              </button>
            )}
          </div>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />

        {loading && (
          <LoadingSpinner message="Building your professional resume with AI..." fullPage />
        )}

        {step === 'form' && !loading && (
          <div style={{ maxWidth: 760 }}>
            {/* Personal Info */}
            <CollapsibleSection title="Personal Information" icon={User} iconColor="#818cf8">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { label: 'Full Name *', field: 'name', placeholder: 'John Doe' },
                  { label: 'Email', field: 'email', placeholder: 'john@email.com' },
                  { label: 'Phone', field: 'phone', placeholder: '+1 234 567 8900' },
                  { label: 'Location', field: 'location', placeholder: 'New York, NY' },
                  { label: 'LinkedIn URL', field: 'linkedin', placeholder: 'linkedin.com/in/johndoe' },
                  { label: 'GitHub URL', field: 'github', placeholder: 'github.com/johndoe' },
                ].map(({ label, field, placeholder }) => (
                  <div key={field} className="form-group">
                    <label className="form-label">{label}</label>
                    <input
                      className="form-input"
                      placeholder={placeholder}
                      value={personalInfo[field]}
                      onChange={(e) => setPersonalInfo((p) => ({ ...p, [field]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </CollapsibleSection>

            {/* Summary */}
            <CollapsibleSection title="Professional Summary" icon={Sparkles} iconColor="#34d399">
              <textarea
                className="form-textarea"
                placeholder="Brief summary of your career goals, skills, and experience. The AI will enhance this."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={4}
              />
            </CollapsibleSection>

            {/* Skills */}
            <CollapsibleSection title="Skills" icon={Award} iconColor="#22d3ee">
              <div className="form-group">
                <label className="form-label">Skills (comma-separated)</label>
                <input
                  className="form-input"
                  placeholder="React, Node.js, Python, SQL, Docker, AWS..."
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </div>
            </CollapsibleSection>

            {/* Experience */}
            <CollapsibleSection title="Work Experience" icon={Briefcase} iconColor="#f59e0b">
              {experience.map((exp, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 10,
                  padding: 16,
                  marginBottom: 12,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
                      Experience #{i + 1}
                    </span>
                    {experience.length > 1 && (
                      <button className="btn btn-danger btn-sm" onClick={() => removeItem(setExperience, i)}>
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <FG label="Job Title">
                      <input className="form-input" placeholder="Software Engineer" value={exp.position} onChange={(e) => updateList(setExperience, i, 'position', e.target.value)} />
                    </FG>
                    <FG label="Company">
                      <input className="form-input" placeholder="Tech Corp" value={exp.company} onChange={(e) => updateList(setExperience, i, 'company', e.target.value)} />
                    </FG>
                    <FG label="Duration">
                      <input className="form-input" placeholder="Jan 2022 – Present" value={exp.duration} onChange={(e) => updateList(setExperience, i, 'duration', e.target.value)} />
                    </FG>
                  </div>
                  <FG label="Description">
                    <textarea className="form-textarea" placeholder="Describe your responsibilities and achievements..." rows={3} value={exp.description} onChange={(e) => updateList(setExperience, i, 'description', e.target.value)} />
                  </FG>
                </div>
              ))}
              <button className="btn btn-secondary btn-sm" onClick={() => addItem(setExperience, { position: '', company: '', duration: '', description: '' })}>
                <Plus size={14} /> Add Experience
              </button>
            </CollapsibleSection>

            {/* Education */}
            <CollapsibleSection title="Education" icon={BookOpen} iconColor="#a78bfa">
              {education.map((edu, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 10,
                  padding: 16,
                  marginBottom: 12,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Education #{i + 1}</span>
                    {education.length > 1 && (
                      <button className="btn btn-danger btn-sm" onClick={() => removeItem(setEducation, i)}>
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <FG label="Degree">
                      <input className="form-input" placeholder="B.Sc. Computer Science" value={edu.degree} onChange={(e) => updateList(setEducation, i, 'degree', e.target.value)} />
                    </FG>
                    <FG label="Institution">
                      <input className="form-input" placeholder="MIT" value={edu.institution} onChange={(e) => updateList(setEducation, i, 'institution', e.target.value)} />
                    </FG>
                    <FG label="Year / Duration">
                      <input className="form-input" placeholder="2018 – 2022" value={edu.year} onChange={(e) => updateList(setEducation, i, 'year', e.target.value)} />
                    </FG>
                  </div>
                </div>
              ))}
              <button className="btn btn-secondary btn-sm" onClick={() => addItem(setEducation, { degree: '', institution: '', year: '' })}>
                <Plus size={14} /> Add Education
              </button>
            </CollapsibleSection>

            {/* Projects */}
            <CollapsibleSection title="Projects" icon={FolderOpen} iconColor="#fb923c">
              {projects.map((proj, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 10,
                  padding: 16,
                  marginBottom: 12,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Project #{i + 1}</span>
                    {projects.length > 1 && (
                      <button className="btn btn-danger btn-sm" onClick={() => removeItem(setProjects, i)}>
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                  <FG label="Project Name">
                    <input className="form-input" placeholder="E-Commerce Platform" value={proj.name} onChange={(e) => updateList(setProjects, i, 'name', e.target.value)} />
                  </FG>
                  <FG label="Description">
                    <textarea className="form-textarea" placeholder="What did you build and what technologies did you use?" rows={3} value={proj.description} onChange={(e) => updateList(setProjects, i, 'description', e.target.value)} />
                  </FG>
                </div>
              ))}
              <button className="btn btn-secondary btn-sm" onClick={() => addItem(setProjects, { name: '', description: '' })}>
                <Plus size={14} /> Add Project
              </button>
            </CollapsibleSection>

            {/* Certifications + Languages */}
            <CollapsibleSection title="Certifications & Languages" icon={Globe} iconColor="#22d3ee" defaultOpen={false}>
              <div className="form-group" style={{ marginBottom: 16 }}>
                <label className="form-label">Certifications (comma-separated)</label>
                <input
                  className="form-input"
                  placeholder="AWS Certified Developer, Google Cloud Associate..."
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Languages (comma-separated)</label>
                <input
                  className="form-input"
                  placeholder="English (Native), Bengali (Fluent), Spanish (Basic)..."
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                />
              </div>
            </CollapsibleSection>

            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <button
                className="btn btn-primary btn-lg"
                onClick={handleGenerate}
                disabled={loading}
              >
                <Wand2 size={18} /> Build My Resume with AI
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 10 }}>
                AI will professionally enhance your content and generate a preview
              </p>
            </div>
          </div>
        )}

        {/* Preview */}
        {step === 'preview' && generatedResume && !loading && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {/* AI Enhanced Data */}
            <div>
              <div className="alert alert-success" style={{ marginBottom: 16 }}>
                <span>✨ AI has enhanced your resume content. Review the preview and download your PDF.</span>
              </div>

              {/* Skills */}
              {generatedResume.skills?.length > 0 && (
                <div className="card" style={{ marginBottom: 16 }}>
                  <h3 style={{ fontWeight: 700, marginBottom: 10, fontSize: '0.9rem' }}>Skills</h3>
                  <div className="tag-list">
                    {generatedResume.skills.map((s, i) => <span key={i} className="badge badge-primary">{s}</span>)}
                  </div>
                </div>
              )}

              {/* Download */}
              <button
                className="btn btn-primary w-full btn-lg"
                onClick={handleDownloadPDF}
                disabled={downloading}
                style={{ marginBottom: 12 }}
              >
                {downloading ? (
                  <><span className="loading-spinner loading-spinner-sm" /> Generating PDF...</>
                ) : (
                  <><Download size={18} /> Download as PDF</>
                )}
              </button>
              <button className="btn btn-secondary w-full" onClick={() => setStep('form')}>
                ← Edit Information
              </button>
            </div>

            {/* Preview */}
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: 12, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                Live Preview
              </h3>
              <ResumePreview data={generatedResume} />
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResumeBuilder;
