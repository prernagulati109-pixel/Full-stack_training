function TaskSkeleton() {
  return (
    <div className="skeleton-list">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-row">
            <div className="skeleton-icon" />
            <div className="skeleton-content">
              <div className="skeleton-line skeleton-line-lg" />
              <div className="skeleton-line skeleton-line-sm" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskSkeleton;