import { useMemo, useId } from 'react';
import { useSearchFilter } from '../hooks/useSearchFilter.js';
import TaskItem from './TaskItem.jsx';
import TaskSkeleton from './TaskSkeleton.jsx';

function TaskList({ tasks, loading }) {
  const listId = useId();
  const { filteredTasks, searchTerm, filter } = useSearchFilter(tasks);

  const visibleTasks = useMemo(() => {
    return filteredTasks;
  }, [filteredTasks]);

  if (loading && tasks.length === 0) {
    return <TaskSkeleton />;
  }

  return (
    <div className="task-list">
      {visibleTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg className="empty-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="empty-title">
            {searchTerm || filter !== 'all' 
              ? 'No tasks match your search' 
              : 'No tasks yet'
            }
          </h3>
          <p className="empty-copy">
            {searchTerm || filter !== 'all' 
              ? 'Try adjusting your search or filter' 
              : 'Get started by adding a task above'
            }
          </p>
        </div>
      ) : (
        <ul id={listId} className="task-list-items">
          {visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;