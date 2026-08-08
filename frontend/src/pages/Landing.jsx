import { Link } from 'react-router-dom';
import {
  Brain,
  MessageSquare,
  Briefcase,
  Sparkles,
  Mail,
  Wand2,
  ArrowRight,
  CheckCircle2,
  Zap,
  Star,
  FileText,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI Resume Analysis',
    desc: 'Get an instant ATS score, identify weaknesses, and receive actionable suggestions powered by Gemma AI.',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
  },
  {
    icon: MessageSquare,
    title: 'Interview Preparation',
    desc: 'Generate personalized interview questions from your resume and get AI-evaluated feedback on your answers.',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.12)',
  },
  {
    icon: Briefcase,
    title: 'Job Match Analysis',
    desc: 'Paste any job description and instantly see how well your resume matches, with missing skills identified.',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.12)',
  },
  {
    icon: Sparkles,
    title: 'Resume Improvement',
    desc: 'AI-powered resume optimization tailored to a specific job description with ATS keyword suggestions.',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.12)',
  },
  {
    icon: Mail,
    title: 'Cover Letter Generator',
    desc: 'Generate a professional, personalized cover letter in seconds using your resume and a job description.',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
  },
  {
    icon: Wand2,
    title: 'AI Resume Builder',
    desc: 'Build a stunning, ATS-optimized resume from scratch with AI assistance and download as a PDF.',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.12)',
  },
];

const steps = [
  { step: '01', title: 'Upload Your Resume', desc: 'Upload your existing CV as a PDF or create one from scratch using our AI builder.' },
  { step: '02', title: 'AI Analysis', desc: 'Our locally-hosted Gemma AI instantly analyzes your resume against industry standards.' },
  { step: '03', title: 'Get Actionable Results', desc: 'Receive scores, skill gaps, interview questions, and improvement tips tailored to you.' },
  { step: '04', title: 'Land Your Dream Job', desc: 'Apply with confidence using an optimized resume and thorough interview preparation.' },
];

const Landing = () => {
  return (
    <div style={{ background: 'var(--color-bg-primary)' }}>
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontWeight: 800, fontSize: '1.25rem', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            CareerPilot AI
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link to="/login" className="btn btn-secondary btn-sm">Sign In</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="hero-bg-glow hero-bg-glow-1" />
        <div className="hero-bg-glow hero-bg-glow-2" />
        <div className="container" style={{ paddingTop: 100, paddingBottom: 80, position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto' }}>
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 999, padding: '6px 16px', marginBottom: 24 }}>
              <Zap size={13} style={{ color: '#818cf8' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#818cf8', letterSpacing: '0.05em' }}>
                Powered by Local AI · Privacy First
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 20 }}>
              Your AI-Powered{' '}
              <span className="gradient-text">Career Co-Pilot</span>
            </h1>

            <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', maxWidth: 580, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Analyze your resume, prepare for interviews, match job descriptions, and build a stunning CV — all with the power of locally-hosted Gemma AI.
            </p>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary btn-lg">
                Start for Free <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-secondary btn-lg">
                Sign In
              </Link>
            </div>

            {/* Trust badges */}
            <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 40, flexWrap: 'wrap' }}>
              {['ATS Optimized', '100% Local AI', 'PDF Export', 'Interview Ready'].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={15} style={{ color: '#10b981' }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div style={{ maxWidth: 900, margin: '60px auto 0', position: 'relative' }}>
            <div style={{
              background: 'rgba(15,15,30,0.8)',
              border: '1px solid var(--color-border)',
              borderRadius: 20,
              padding: 28,
              backdropFilter: 'blur(20px)',
              boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
            }}>
              {/* Mock dashboard preview */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 }}>
                {[
                  { label: 'Resume Score', value: '87', color: '#10b981' },
                  { label: 'Job Match', value: '73%', color: '#6366f1' },
                  { label: 'Interview Ready', value: '91', color: '#8b5cf6' },
                ].map((stat) => (
                  <div key={stat.label} style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 12,
                    padding: '16px',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '1.75rem', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{stat.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 10, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Brain size={16} style={{ color: '#818cf8' }} />
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#818cf8' }}>AI Analysis Complete</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker'].map((skill) => (
                    <span key={skill} className="badge badge-primary">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '100px 0', background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Star size={14} style={{ color: '#f59e0b' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Features</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, marginBottom: 16 }}>
              Everything You Need to <span className="gradient-text">Land the Job</span>
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
              Six powerful AI tools working together to supercharge your job search from resume to offer.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon-wrapper" style={{ background: f.bg }}>
                  <f.icon size={24} style={{ color: f.color }} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, marginBottom: 16 }}>
              How It <span className="gradient-text">Works</span>
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: 480, margin: '0 auto' }}>
              From upload to offer in four simple steps.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {steps.map((s, i) => (
              <div key={s.step} style={{ textAlign: 'center', padding: '32px 24px' }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'var(--gradient-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: 'white',
                  boxShadow: '0 8px 20px rgba(99,102,241,0.4)',
                }}>
                  {s.step}
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <FileText size={40} style={{ color: '#818cf8', margin: '0 auto 20px' }} />
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 16 }}>
            Ready to Accelerate Your Career?
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 32, maxWidth: 400, margin: '0 auto 32px' }}>
            Join CareerPilot AI and let our local AI model be your personal career coach.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg">
            Create Free Account <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--color-border)', padding: '32px 0', background: 'var(--color-bg-secondary)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            CareerPilot AI
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            Built with ❤️ · Powered by Gemma AI · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
