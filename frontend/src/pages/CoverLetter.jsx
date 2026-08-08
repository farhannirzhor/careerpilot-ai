import { useState } from 'react';
import { Mail, Copy, CheckCircle2, RefreshCw, FileText } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorAlert from '../components/ui/ErrorAlert';
import { generateCoverLetter } from '../services/aiService';
import { getErrorMessage } from '../utils/formatters';

const CoverLetter = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!jobDescription.trim()) { setError('Please paste a job description first.'); return; }
    setLoading(true);
    setError('');
    setCoverLetter('');
    try {
      const res = await generateCoverLetter(jobDescription.trim());
      setCoverLetter(res.data.coverLetter || '');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleRegenerate = () => {
    setCoverLetter('');
    handleGenerate();
  };

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        <div style={{ marginBottom: 28 }}>
          <h1 className="page-title">Cover Letter Generator</h1>
          <p className="page-subtitle">Generate a professional, personalized cover letter using your resume and target role</p>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />

        <div style={{ display: 'grid', gridTemplateColumns: coverLetter ? '1fr 1.2fr' : '1fr', gap: 24, marginTop: error ? 16 : 0 }}>
          {/* Input */}
          <div className="card">
            <h2 style={{ fontWeight: 700, marginBottom: 14, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Mail size={18} style={{ color: '#fbbf24' }} />
              Job Description
            </h2>
            <textarea
              className="form-textarea"
              placeholder="Paste the full job description here. The AI will write a personalized cover letter based on your resume and this role..."
              value={jobDescription}
              onChange={(e) => { setJobDescription(e.target.value); setError(''); }}
              rows={coverLetter ? 14 : 10}
              disabled={loading}
            />
            <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary flex-1"
                onClick={handleGenerate}
                disabled={loading || !jobDescription.trim()}
              >
                {loading ? (
                  <><span className="loading-spinner loading-spinner-sm" /> Generating...</>
                ) : (
                  <><Mail size={16} /> Generate Cover Letter</>
                )}
              </button>
              {coverLetter && (
                <button className="btn btn-secondary" onClick={handleRegenerate} disabled={loading}>
                  <RefreshCw size={15} /> Regenerate
                </button>
              )}
            </div>
          </div>

          {/* Cover Letter Output */}
          {coverLetter && (
            <div className="card animate-slideInLeft">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FileText size={18} style={{ color: '#818cf8' }} />
                  <h2 style={{ fontWeight: 700, fontSize: '1rem' }}>Your Cover Letter</h2>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={handleCopy}
                >
                  {copied ? (
                    <><CheckCircle2 size={14} style={{ color: '#10b981' }} /> Copied!</>
                  ) : (
                    <><Copy size={14} /> Copy</>
                  )}
                </button>
              </div>

              {/* Document-style display */}
              <div className="cover-letter-document">
                {coverLetter}
              </div>

              <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-primary flex-1" onClick={handleCopy}>
                  {copied ? <CheckCircle2 size={15} /> : <Copy size={15} />}
                  {copied ? 'Copied to Clipboard!' : 'Copy Cover Letter'}
                </button>
                <button className="btn btn-secondary" onClick={handleRegenerate} disabled={loading}>
                  <RefreshCw size={15} /> Regenerate
                </button>
              </div>

              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 12, textAlign: 'center' }}>
                Review and personalize before sending. AI-generated content should be verified.
              </p>
            </div>
          )}
        </div>

        {loading && (
          <div style={{ marginTop: 20 }}>
            <LoadingSpinner message="Writing your personalized cover letter with AI..." />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CoverLetter;
