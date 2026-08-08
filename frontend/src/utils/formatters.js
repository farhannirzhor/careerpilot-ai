/**
 * Extract a readable error message from Axios error response
 */
export const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    'Something went wrong. Please try again.'
  );
};

/**
 * Format a score (0–100) as percentage string
 */
export const formatScore = (score) => {
  if (score == null) return '—';
  return `${Math.round(score)}`;
};

/**
 * Get color class based on score value (0–100)
 */
export const getScoreColor = (score) => {
  if (score >= 75) return '#10b981'; // green
  if (score >= 50) return '#f59e0b'; // yellow
  return '#ef4444'; // red
};

/**
 * Get color for 0–10 scores (interview metrics)
 */
export const getMetricColor = (score) => {
  if (score >= 7) return '#10b981';
  if (score >= 4) return '#f59e0b';
  return '#ef4444';
};

/**
 * Convert score 0–10 to 0–100 for progress bar
 */
export const scoreToPercent = (score, max = 10) =>
  Math.round((score / max) * 100);

/**
 * Trigger browser file download from a Blob
 */
export const triggerBlobDownload = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Get user initials from name string
 */
export const getInitials = (name = '') => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Truncate string to max length
 */
export const truncate = (str, max = 60) => {
  if (!str) return '';
  return str.length <= max ? str : str.slice(0, max) + '...';
};
