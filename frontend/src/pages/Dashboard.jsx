import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  MessageSquare,
  Briefcase,
  Sparkles,
  Mail,
  Wand2,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Upload,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import useAuth from '../hooks/useAuth';
import { getResume } from '../services/resumeService';

const quickActions = [
  { to: '/resume-analysis', icon: Brain, label: 'Analyze Resume', color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
  { to: '/interview', icon: MessageSquare, label: 'Interview Prep', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
  { to: '/job-match', icon: Briefcase, label: 'Job Match', color: '#06b6d4', bg: 'rgba(6,182,212,0.12)' },
  { to: '/resume-improvement', icon: Sparkles, label: 'Improve Resume', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { to: '/cover-letter', icon: Mail, label: 'Cover Letter', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { to: '/resume-builder', icon: Wand2, label: 'Build Resume', color: '#f97316', bg: 'rgba(249,115,22,0.12)' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [resume, setResume] = useState(null);
  const [resumeLoading, setResumeLoading] = useState(true);

  const firstName = user?.name?.split(' ')[0] || 'there';

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await getResume();
        setResume(res.data);
      } catch {
        setResume(null);
      } finally {
        setResumeLoading(false);
      }
    };
    fetchResume();
  }, []);

  const hasPDF = resume?.resumeFile;

  return (
    <DashboardLayout>
      <div className="animate-slideUp">
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            Welcome back, <span className="gradient-text">{firstName}</span> 👋
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>
            Your AI-powered career dashboard. Let's get you ready for your next opportunity.
          </p>
        </div>

        {/* Status Banner */}
        {!resumeLoading && (
          <div
            className={`alert ${hasPDF ? 'alert-success' : 'alert-warning'}`}
            style={{ marginBottom: 28 }}
          >
            {hasPDF ? <CheckCircle2 size={16} style={{ flexShrink: 0 }} /> : <AlertCircle size={16} style={{ flexShrink: 0 }} />}
            <div>
              {hasPDF ? (
                <span>
                  <strong>Resume PDF uploaded.</strong> All AI features are ready to use.
                </span>
              ) : !resume ? (
                <span>
                  <strong>No resume found.</strong>{' '}
                  <Link to="/resume" style={{ color: 'inherit', fontWeight: 700, textDecoration: 'underline' }}>
                    Create your resume profile
                  </Link>{' '}
                  first, then upload a PDF to unlock AI features.
                </span>
              ) : (
                <span>
                  <strong>Resume profile exists but no PDF uploaded.</strong>{' '}
                  <Link to="/resume" style={{ color: 'inherit', fontWeight: 700, textDecoration: 'underline' }}>
                    Upload your PDF
                  </Link>{' '}
                  to unlock AI analysis features.
                </span>
              )}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="stats-grid" style={{ marginBottom: 32 }}>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.12)' }}>
              <FileText size={20} style={{ color: '#818cf8' }} />
            </div>
            <div className="stat-value gradient-text">{resume ? '1' : '0'}</div>
            <div className="stat-label">Resume Profile</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(6,182,212,0.12)' }}>
              <Upload size={20} style={{ color: '#22d3ee' }} />
            </div>
            <div className="stat-value" style={{ color: hasPDF ? '#10b981' : '#94a3b8' }}>
              {hasPDF ? 'Yes' : 'No'}
            </div>
            <div className="stat-label">PDF Uploaded</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.12)' }}>
              <Brain size={20} style={{ color: '#34d399' }} />
            </div>
            <div className="stat-value" style={{ color: '#818cf8' }}>6</div>
            <div className="stat-label">AI Tools Available</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.12)' }}>
              <Sparkles size={20} style={{ color: '#fbbf24' }} />
            </div>
            <div className="stat-value" style={{ color: '#fbbf24' }}>AI</div>
            <div className="stat-label">Powered by Gemma</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ marginBottom: 40 }}>
          <h2 className="section-title" style={{ fontSize: '1.1rem', marginBottom: 16 }}>
            Quick Actions
          </h2>
          <div className="quick-actions-grid">
            {quickActions.map(({ to, icon: Icon, label, color, bg }) => (
              <Link key={to} to={to} className="quick-action-card">
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={22} style={{ color }} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Getting Started */}
        {!hasPDF && (
          <div style={{
            background: 'var(--gradient-card)',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: 'var(--radius-xl)',
            padding: 28,
          }}>
            <h2 style={{ fontWeight: 700, marginBottom: 16, fontSize: '1.1rem' }}>
              🚀 Getting Started Checklist
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { done: true, label: 'Create your CareerPilot account', link: null },
                { done: !!resume, label: 'Create your resume profile', link: '/resume' },
                { done: hasPDF, label: 'Upload your resume PDF', link: '/resume' },
                { done: false, label: 'Run your first AI resume analysis', link: '/resume-analysis' },
                { done: false, label: 'Practice your interview skills', link: '/interview' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {item.done ? (
                    <CheckCircle2 size={18} style={{ color: '#10b981', flexShrink: 0 }} />
                  ) : (
                    <div style={{
                      width: 18, height: 18, borderRadius: '50%',
                      border: '2px solid var(--color-border)',
                      flexShrink: 0,
                    }} />
                  )}
                  {item.link && !item.done ? (
                    <Link to={item.link} style={{
                      fontSize: '0.875rem',
                      color: 'var(--color-primary-light)',
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      {item.label}
                      <ArrowRight size={13} />
                    </Link>
                  ) : (
                    <span style={{
                      fontSize: '0.875rem',
                      color: item.done ? 'var(--color-text-secondary)' : 'var(--color-text-primary)',
                      textDecoration: item.done ? 'line-through' : 'none',
                      opacity: item.done ? 0.6 : 1,
                    }}>
                      {item.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
