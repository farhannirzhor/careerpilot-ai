import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Brain,
  MessageSquare,
  Briefcase,
  Sparkles,
  Mail,
  Wand2,
  LogOut,
  ChevronRight,
  X,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { getInitials } from '../../utils/formatters';

const navItems = [
  {
    section: 'Overview',
    links: [
      { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/resume', icon: FileText, label: 'My Resume' },
    ],
  },
  {
    section: 'AI Features',
    links: [
      { to: '/resume-analysis', icon: Brain, label: 'Resume Analysis' },
      { to: '/interview', icon: MessageSquare, label: 'Interview Prep' },
      { to: '/job-match', icon: Briefcase, label: 'Job Match' },
      { to: '/resume-improvement', icon: Sparkles, label: 'Resume Improvement' },
      { to: '/cover-letter', icon: Mail, label: 'Cover Letter' },
      { to: '/resume-builder', icon: Wand2, label: 'Resume Builder' },
    ],
  },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div className="sidebar-logo-text">CareerPilot AI</div>
              <div className="sidebar-logo-sub">AI Career Assistant</div>
            </div>
            {/* Mobile close */}
            <button
              className="btn-ghost btn-icon"
              onClick={onClose}
              style={{ display: 'none' }}
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((section) => (
            <div key={section.section}>
              <div className="sidebar-section-label">{section.section}</div>
              {section.links.map(({ to, icon: Icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                  }
                  onClick={onClose}
                >
                  <Icon size={17} className="sidebar-icon" />
                  <span>{label}</span>
                  <ChevronRight
                    size={14}
                    style={{ marginLeft: 'auto', opacity: 0.4 }}
                  />
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer / User */}
        <div className="sidebar-footer">
          {user && (
            <div className="sidebar-user">
              <div className="sidebar-avatar">{getInitials(user.name)}</div>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div className="sidebar-user-name">{user.name}</div>
                <div className="sidebar-user-email">{user.email}</div>
              </div>
            </div>
          )}
          <button
            className="btn btn-ghost w-full"
            onClick={handleLogout}
            style={{ justifyContent: 'flex-start', gap: 8, color: 'var(--color-text-muted)', marginTop: 4 }}
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
