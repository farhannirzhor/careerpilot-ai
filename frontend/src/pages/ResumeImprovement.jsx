import { useState } from 'react';
import { Sparkles, Copy, CheckCircle2, Lightbulb, RefreshCw, Key } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorAlert from '../components/ui/ErrorAlert';
import TagList from '../components/ui/TagList';
import { improveResume } from '../services/aiService';
import { getErrorMessage } from '../utils/formatters';

const Section = ({ title, icon: Icon, iconColor, children }) => (
  <div className="card" style={{ marginBottom: 0 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
      <Icon size={18} style={{ color: iconColor }} />
      <h3 style={{ fontWeight: 700 }}>{title}</h3>
    </div>
    {children}
  </div>
);

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button className="btn btn-secondary btn-sm" onClick={handleCopy} style={{ flexShrink: 0 }}>
      {copied ? <CheckCircle2 size={13} style={{ color: '#10b981' }} /> : <Copy size={13} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
};

const ResumeImprovement = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!jobDescription.trim()) { setError('Please paste a job description first.'); return; }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await improveResume(jobDescription.trim());
      setResult(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        <div style={{ marginBottom: 28 }}>
          <h1 className="page-title">Resume Improvement</h1>
          <p className="page-subtitle">AI-powered resume optimization tailored to a specific job description</p>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />

        {/* Input */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontWeight: 700, marginBottom: 14, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} style={{ color: '#34d399' }} />
            Target Job Description
          </h2>
          <textarea
            className="form-textarea"
            placeholder="Paste the job description you're targeting. The AI will suggest improvements to your resume to better match this role..."
            value={jobDescription}
            onChange={(e) => { setJobDescription(e.target.value); setError(''); }}
            rows={9}
            disabled={loading}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
            <button
              className="btn btn-primary"
              onClick={handleGenerate}
              disabled={loading || !jobDescription.trim()}
            >
              {loading ? (
                <><span className="loading-spinner loading-spinner-sm" /> Generating...</>
              ) : (
                <><Sparkles size={16} /> Generate Improvements</>
              )}
            </button>
          </div>
        </div>

        {loading && (
          <LoadingSpinner message="Generating personalized resume improvements with AI..." fullPage />
        )}

        {result && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Optimized Summary */}
            {result.optimizedSummary && (
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Sparkles size={18} style={{ color: '#34d399' }} />
                    <h3 style={{ fontWeight: 700 }}>Optimized Professional Summary</h3>
                  </div>
                  <CopyButton text={result.optimizedSummary} />
                </div>
                <div style={{
                  background: 'rgba(16,185,129,0.05)',
                  border: '1px solid rgba(16,185,129,0.15)',
                  borderRadius: 'var(--radius-md)',
                  padding: 16,
                  fontSize: '0.9rem',
                  lineHeight: 1.7,
                  color: 'var(--color-text-secondary)',
                  fontStyle: 'italic',
                }}>
                  "{result.optimizedSummary}"
                </div>
              </div>
            )}

            {/* 2-col: Recommended Skills + ATS Keywords */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <CheckCircle2 size={18} style={{ color: '#818cf8' }} />
                  <h3 style={{ fontWeight: 700 }}>Recommended Skills to Emphasize</h3>
                </div>
                <TagList items={result.recommendedSkills} variant="primary" emptyText="No specific skills recommended" />
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <Key size={18} style={{ color: '#22d3ee' }} />
                  <h3 style={{ fontWeight: 700 }}>ATS Keywords</h3>
                </div>
                <TagList items={result.atsKeywords} variant="cyan" emptyText="No ATS keywords identified" />
              </div>
            </div>

            {/* Experience Improvements */}
            {(result.experienceImprovements || []).length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Lightbulb size={18} style={{ color: '#f59e0b' }} />
                    <h3 style={{ fontWeight: 700 }}>Experience Improvements</h3>
                  </div>
                  <CopyButton text={result.experienceImprovements.join('\n')} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.experienceImprovements.map((item, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 12, padding: '12px 14px',
                      background: 'rgba(245,158,11,0.05)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(245,158,11,0.15)',
                    }}>
                      <span style={{ color: '#fbbf24', fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Improvements */}
            {(result.projectImprovements || []).length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Lightbulb size={18} style={{ color: '#a78bfa' }} />
                    <h3 style={{ fontWeight: 700 }}>Project Improvements</h3>
                  </div>
                  <CopyButton text={result.projectImprovements.join('\n')} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.projectImprovements.map((item, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 12, padding: '12px 14px',
                      background: 'rgba(139,92,246,0.05)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(139,92,246,0.15)',
                    }}>
                      <span style={{ color: '#a78bfa', fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {(result.recommendations || []).length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <CheckCircle2 size={18} style={{ color: '#34d399' }} />
                  <h3 style={{ fontWeight: 700 }}>General Recommendations</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.recommendations.map((r, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <CheckCircle2 size={14} style={{ color: '#10b981', marginTop: 3, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-secondary" onClick={() => { setResult(null); setJobDescription(''); }}>
                <RefreshCw size={15} /> Try Another Job
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResumeImprovement;
