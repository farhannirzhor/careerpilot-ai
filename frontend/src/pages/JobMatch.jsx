import { useState } from 'react';
import { Briefcase, CheckCircle2, XCircle, Lightbulb, RefreshCw } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorAlert from '../components/ui/ErrorAlert';
import ScoreCard from '../components/ui/ScoreCard';
import TagList from '../components/ui/TagList';
import { analyzeJobMatch } from '../services/aiService';
import { getErrorMessage } from '../utils/formatters';

const JobMatch = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) { setError('Please paste a job description first.'); return; }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await analyzeJobMatch(jobDescription.trim());
      setResult(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const getMatchLabel = (score) => {
    if (score >= 75) return { label: 'Excellent Match', color: '#10b981' };
    if (score >= 50) return { label: 'Good Match', color: '#f59e0b' };
    if (score >= 25) return { label: 'Partial Match', color: '#f97316' };
    return { label: 'Low Match', color: '#ef4444' };
  };

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        <div style={{ marginBottom: 28 }}>
          <h1 className="page-title">Job Match Analysis</h1>
          <p className="page-subtitle">Compare your resume against any job description to see how well you fit</p>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />

        {/* Input */}
        <div className="card" style={{ marginBottom: 24, marginTop: error ? 16 : 0 }}>
          <h2 style={{ fontWeight: 700, marginBottom: 14, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Briefcase size={18} style={{ color: '#22d3ee' }} />
            Paste Job Description
          </h2>
          <textarea
            className="form-textarea"
            placeholder="Paste the full job description here including requirements, responsibilities, and qualifications..."
            value={jobDescription}
            onChange={(e) => { setJobDescription(e.target.value); setError(''); }}
            rows={10}
            disabled={loading}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
            <button
              className="btn btn-primary"
              onClick={handleAnalyze}
              disabled={loading || !jobDescription.trim()}
            >
              {loading ? (
                <><span className="loading-spinner loading-spinner-sm" /> Analyzing...</>
              ) : (
                <><Briefcase size={16} /> Analyze Job Match</>
              )}
            </button>
          </div>
        </div>

        {loading && (
          <LoadingSpinner message="Comparing your resume against the job description..." fullPage />
        )}

        {result && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Match score hero */}
            <div className="card" style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.05) 100%)',
              border: '1px solid rgba(99,102,241,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              flexWrap: 'wrap',
              padding: 28,
            }}>
              <ScoreCard score={result.matchScore || 0} max={100} size="lg" />
              <div style={{ flex: 1, minWidth: 200 }}>
                {(() => {
                  const { label, color } = getMatchLabel(result.matchScore || 0);
                  return (
                    <>
                      <div style={{
                        display: 'inline-block',
                        background: `${color}22`,
                        color,
                        border: `1px solid ${color}44`,
                        borderRadius: 'var(--radius-full)',
                        padding: '4px 14px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        marginBottom: 10,
                      }}>
                        {label}
                      </div>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 6 }}>
                        {result.matchScore || 0}% Match Score
                      </h2>
                      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                        {result.matchScore >= 75
                          ? 'Your resume is a strong fit for this role. Apply with confidence!'
                          : result.matchScore >= 50
                          ? 'You have a solid foundation. Consider addressing the missing skills.'
                          : 'Significant skill gaps exist. Focus on acquiring the missing skills.'}
                      </p>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Matched + Missing skills */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  <h3 style={{ fontWeight: 700 }}>Matched Skills</h3>
                  <span className="badge badge-green" style={{ marginLeft: 'auto' }}>
                    {(result.matchedSkills || []).length}
                  </span>
                </div>
                <TagList items={result.matchedSkills} variant="green" emptyText="No matching skills found" />
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <XCircle size={18} style={{ color: '#ef4444' }} />
                  <h3 style={{ fontWeight: 700 }}>Missing Skills</h3>
                  <span className="badge badge-red" style={{ marginLeft: 'auto' }}>
                    {(result.missingSkills || []).length}
                  </span>
                </div>
                <TagList items={result.missingSkills} variant="red" emptyText="No missing skills — perfect match!" />
              </div>
            </div>

            {/* Strengths */}
            {(result.strengths || []).length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  <h3 style={{ fontWeight: 700 }}>Your Strengths for This Role</h3>
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.strengths.map((s, i) => (
                    <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <CheckCircle2 size={14} style={{ color: '#10b981', marginTop: 3, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            {(result.recommendations || []).length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <Lightbulb size={18} style={{ color: '#818cf8' }} />
                  <h3 style={{ fontWeight: 700 }}>AI Recommendations</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {result.recommendations.map((r, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 12, padding: '12px 14px',
                      background: 'rgba(99,102,241,0.06)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(99,102,241,0.15)',
                    }}>
                      <span style={{ color: '#818cf8', fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-secondary" onClick={() => { setResult(null); setJobDescription(''); }}>
                <RefreshCw size={15} /> Analyze Another Job
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default JobMatch;
