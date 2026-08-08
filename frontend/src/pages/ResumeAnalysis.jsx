import { useState } from 'react';
import { Brain, RefreshCw, CheckCircle2, XCircle, AlertTriangle, Lightbulb, Cpu } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorAlert from '../components/ui/ErrorAlert';
import ScoreCard from '../components/ui/ScoreCard';
import ProgressBar from '../components/ui/ProgressBar';
import TagList from '../components/ui/TagList';
import { analyzeResume } from '../services/aiService';
import { getErrorMessage } from '../utils/formatters';

const ResumeAnalysis = () => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    setAnalysis(null);
    try {
      const res = await analyzeResume();
      setAnalysis(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const getATSColor = (ats) => {
    if (!ats) return 'var(--color-text-muted)';
    const lower = ats.toLowerCase();
    if (lower.includes('high') || lower.includes('excellent') || lower.includes('good')) return '#10b981';
    if (lower.includes('medium') || lower.includes('moderate')) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
          <div>
            <h1 className="page-title">Resume Analysis</h1>
            <p className="page-subtitle">AI-powered ATS scoring and detailed resume evaluation</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? (
              <><span className="loading-spinner loading-spinner-sm" /> Analyzing...</>
            ) : (
              <><Brain size={16} /> {analysis ? 'Re-analyze' : 'Analyze My Resume'}</>
            )}
          </button>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />

        {loading && (
          <LoadingSpinner
            message="Analyzing your resume with AI... This may take 30–60 seconds."
            fullPage
          />
        )}

        {!loading && !analysis && !error && (
          <div className="card" style={{ textAlign: 'center', padding: 60 }}>
            <Brain size={52} style={{ color: '#6366f1', margin: '0 auto 20px', opacity: 0.6 }} />
            <h2 style={{ fontWeight: 700, marginBottom: 10 }}>Ready to Analyze</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24, maxWidth: 420, margin: '0 auto 24px' }}>
              Click the button above to run a comprehensive AI review of your resume. Make sure you've uploaded a PDF first.
            </p>
            <button className="btn btn-primary btn-lg" onClick={handleAnalyze}>
              <Brain size={18} /> Analyze My Resume
            </button>
          </div>
        )}

        {analysis && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Score + ATS row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 20, alignItems: 'center' }}>
              <div className="card" style={{ textAlign: 'center', padding: 28 }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 16, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Overall Score
                </p>
                <ScoreCard score={analysis.overallScore || 0} max={100} size="lg" />
                <p style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>out of 100</p>
              </div>

              <div className="card" style={{ height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <Cpu size={18} style={{ color: '#22d3ee' }} />
                  <h3 style={{ fontWeight: 700 }}>ATS Compatibility</h3>
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'rgba(255,255,255,0.04)',
                  padding: '10px 18px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-border)',
                  marginBottom: 12,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: getATSColor(analysis.atsCompatibility) }} />
                  <span style={{ color: getATSColor(analysis.atsCompatibility), fontWeight: 700, fontSize: '1.1rem' }}>
                    {analysis.atsCompatibility || 'Unknown'}
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  ATS (Applicant Tracking System) compatibility indicates how well automated recruiting software can parse your resume.
                </p>

                {/* Score bar */}
                <div style={{ marginTop: 20 }}>
                  <ProgressBar value={analysis.overallScore || 0} max={100} label="Resume Quality Score" />
                </div>
              </div>
            </div>

            {/* Strengths + Weaknesses */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  <h3 style={{ fontWeight: 700 }}>Strengths</h3>
                  <span className="badge badge-green" style={{ marginLeft: 'auto' }}>{(analysis.strengths || []).length}</span>
                </div>
                {(analysis.strengths || []).length === 0 ? (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No strengths identified.</p>
                ) : (
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {(analysis.strengths || []).map((s, i) => (
                      <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <CheckCircle2 size={14} style={{ color: '#10b981', marginTop: 3, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{s}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <XCircle size={18} style={{ color: '#ef4444' }} />
                  <h3 style={{ fontWeight: 700 }}>Weaknesses</h3>
                  <span className="badge badge-red" style={{ marginLeft: 'auto' }}>{(analysis.weaknesses || []).length}</span>
                </div>
                {(analysis.weaknesses || []).length === 0 ? (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No weaknesses identified.</p>
                ) : (
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {(analysis.weaknesses || []).map((w, i) => (
                      <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <XCircle size={14} style={{ color: '#ef4444', marginTop: 3, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{w}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <AlertTriangle size={18} style={{ color: '#f59e0b' }} />
                <h3 style={{ fontWeight: 700 }}>Missing Skills</h3>
              </div>
              <TagList items={analysis.missingSkills} variant="yellow" emptyText="No missing skills identified — great job!" />
            </div>

            {/* Suggestions */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Lightbulb size={18} style={{ color: '#818cf8' }} />
                <h3 style={{ fontWeight: 700 }}>AI Suggestions</h3>
              </div>
              {(analysis.suggestions || []).length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No suggestions at this time.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {(analysis.suggestions || []).map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 12, padding: '12px 14px',
                      background: 'rgba(99,102,241,0.06)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(99,102,241,0.15)',
                    }}>
                      <span style={{ color: '#818cf8', fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Re-analyze */}
            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-secondary" onClick={handleAnalyze} disabled={loading}>
                <RefreshCw size={15} /> Re-analyze Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResumeAnalysis;
