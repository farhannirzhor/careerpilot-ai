import { useState } from 'react';
import {
  MessageSquare, ArrowRight, CheckCircle2, XCircle, Lightbulb,
  Send, RotateCcw, ChevronDown, ChevronUp,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorAlert from '../components/ui/ErrorAlert';
import ScoreCard from '../components/ui/ScoreCard';
import ProgressBar from '../components/ui/ProgressBar';
import { getInterviewQuestions, getInterviewFeedback } from '../services/aiService';
import { getErrorMessage } from '../utils/formatters';

// Step: 0 = landing, 1 = answering questions, 2 = feedback
const Interview = () => {
  const [step, setStep] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [expandedQ, setExpandedQ] = useState(null);

  const generateQuestions = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getInterviewQuestions();
      setQuestions(res.data.questions || []);
      setAnswers({});
      setStep(1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (idx, value) => {
    setAnswers((prev) => ({ ...prev, [idx]: value }));
  };

  const handleSubmitAnswers = async () => {
    const formatted = questions.map((q, i) => ({
      question: q,
      answer: answers[i] || '',
    }));

    const unanswered = formatted.filter((a) => !a.answer.trim()).length;
    if (unanswered > 0) {
      const proceed = window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`);
      if (!proceed) return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await getInterviewFeedback(formatted);
      setFeedback(res.data);
      setStep(2);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(0);
    setQuestions([]);
    setAnswers({});
    setFeedback(null);
    setError('');
  };

  const answeredCount = questions.filter((_, i) => answers[i]?.trim()).length;

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
          <div>
            <h1 className="page-title">Interview Preparation</h1>
            <p className="page-subtitle">AI-generated questions based on your resume with personalized feedback</p>
          </div>
          {step !== 0 && (
            <button className="btn btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} /> Start Over
            </button>
          )}
        </div>

        <ErrorAlert message={error} onDismiss={() => setError('')} />

        {/* Step 0: Landing */}
        {step === 0 && !loading && (
          <div className="card" style={{ textAlign: 'center', padding: 60 }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(139,92,246,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px',
            }}>
              <MessageSquare size={32} style={{ color: '#a78bfa' }} />
            </div>
            <h2 style={{ fontWeight: 700, marginBottom: 12, fontSize: '1.25rem' }}>Ready for Your Mock Interview?</h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: 480, margin: '0 auto 12px', lineHeight: 1.7 }}>
              Our AI will generate <strong style={{ color: 'var(--color-text-primary)' }}>10 personalized interview questions</strong> based on your resume — 5 technical, 3 project-based, and 2 HR questions.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: 32 }}>
              Answer each question then get detailed AI feedback on your performance.
            </p>
            <button className="btn btn-primary btn-lg" onClick={generateQuestions}>
              <MessageSquare size={18} /> Generate My Interview Questions
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <LoadingSpinner message="Generating personalized interview questions from your resume..." fullPage />
        )}

        {/* Step 1: Questions */}
        {step === 1 && !loading && (
          <div>
            {/* Progress */}
            <div className="card" style={{ marginBottom: 20, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  Answered {answeredCount} of {questions.length} questions
                </span>
                <span style={{ fontSize: '0.875rem', color: answeredCount === questions.length ? '#10b981' : 'var(--color-text-muted)' }}>
                  {answeredCount === questions.length ? '✓ All answered' : `${questions.length - answeredCount} remaining`}
                </span>
              </div>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${(answeredCount / questions.length) * 100}%`,
                    background: 'var(--gradient-primary)',
                  }}
                />
              </div>
            </div>

            {/* Question cards */}
            {questions.map((q, i) => (
              <div key={i} className="question-card">
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}
                  onClick={() => setExpandedQ(expandedQ === i ? null : i)}
                >
                  <span className="question-number">{i + 1}</span>
                  <p className="question-text" style={{ flex: 1 }}>{q}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    {answers[i]?.trim() && <CheckCircle2 size={16} style={{ color: '#10b981' }} />}
                    {expandedQ === i ? <ChevronUp size={16} style={{ color: 'var(--color-text-muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--color-text-muted)' }} />}
                  </div>
                </div>
                {expandedQ === i && (
                  <div style={{ marginTop: 14 }}>
                    <textarea
                      className="form-textarea"
                      placeholder="Type your answer here..."
                      value={answers[i] || ''}
                      onChange={(e) => handleAnswerChange(i, e.target.value)}
                      rows={5}
                      autoFocus
                    />
                  </div>
                )}
              </div>
            ))}

            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <button
                className="btn btn-primary btn-lg"
                onClick={handleSubmitAnswers}
                disabled={submitting}
              >
                {submitting ? (
                  <><span className="loading-spinner loading-spinner-sm" /> Evaluating your answers...</>
                ) : (
                  <><Send size={18} /> Submit Answers for AI Evaluation</>
                )}
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 10 }}>
                This may take up to 60 seconds while AI evaluates your performance
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Feedback */}
        {step === 2 && feedback && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Overall score */}
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 20 }}>
              <div className="card" style={{ textAlign: 'center', padding: 28 }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginBottom: 16, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Overall Score
                </p>
                <ScoreCard score={(feedback.overallScore || 0) * 10} max={100} size="lg" />
                <p style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                  {feedback.overallScore || 0}/10
                </p>
              </div>

              <div className="card">
                <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Performance Breakdown</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { label: 'Technical Knowledge', value: feedback.technicalKnowledge },
                    { label: 'Communication', value: feedback.communication },
                    { label: 'Problem Solving', value: feedback.problemSolving },
                  ].map((m) => (
                    <ProgressBar
                      key={m.label}
                      value={m.value || 0}
                      max={10}
                      label={m.label}
                      colorMode="metric"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths / Weaknesses */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  <h3 style={{ fontWeight: 700 }}>Strengths</h3>
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(feedback.strengths || []).map((s, i) => (
                    <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <CheckCircle2 size={13} style={{ color: '#10b981', marginTop: 3, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <XCircle size={18} style={{ color: '#ef4444' }} />
                  <h3 style={{ fontWeight: 700 }}>Areas to Improve</h3>
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(feedback.weaknesses || []).map((w, i) => (
                    <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <XCircle size={13} style={{ color: '#ef4444', marginTop: 3, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Suggestions */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Lightbulb size={18} style={{ color: '#818cf8' }} />
                <h3 style={{ fontWeight: 700 }}>AI Coaching Suggestions</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(feedback.suggestions || []).map((s, i) => (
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
            </div>

            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={handleReset}>
                <RotateCcw size={15} /> Practice Again
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Interview;
