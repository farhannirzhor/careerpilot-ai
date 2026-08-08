import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

const icons = {
  error: AlertCircle,
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
};

const alertClasses = {
  error: 'alert alert-error',
  success: 'alert alert-success',
  info: 'alert alert-info',
  warning: 'alert alert-warning',
};

const ErrorAlert = ({ message, type = 'error', onDismiss }) => {
  if (!message) return null;

  const Icon = icons[type];

  return (
    <div className={alertClasses[type]} style={{ position: 'relative' }}>
      <Icon size={16} style={{ flexShrink: 0, marginTop: 2 }} />
      <span style={{ flex: 1, lineHeight: 1.5 }}>{message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="btn-ghost btn-icon"
          style={{ padding: 2, marginLeft: 'auto', flexShrink: 0 }}
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
