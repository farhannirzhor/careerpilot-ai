const LoadingSpinner = ({ message = 'Loading...', size = 'md', fullPage = false }) => {
  const spinnerClass = size === 'sm' ? 'loading-spinner loading-spinner-sm' : 'loading-spinner';

  if (fullPage) {
    return (
      <div className="loading-overlay" style={{ minHeight: '60vh' }}>
        <div className={spinnerClass} />
        <p className="loading-text">{message}</p>
      </div>
    );
  }

  return (
    <div className="loading-overlay">
      <div className={spinnerClass} />
      <p className="loading-text">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
