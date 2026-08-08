/**
 * TagList — renders an array of strings as badges
 * variant: 'primary' | 'green' | 'red' | 'yellow' | 'cyan' | 'purple'
 */
const TagList = ({ items = [], variant = 'primary', emptyText = 'None' }) => {
  if (!items || items.length === 0) {
    return (
      <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
        {emptyText}
      </span>
    );
  }

  return (
    <div className="tag-list">
      {items.map((item, i) => (
        <span key={i} className={`badge badge-${variant}`}>
          {item}
        </span>
      ))}
    </div>
  );
};

export default TagList;
