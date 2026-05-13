import { useTasks } from '../hooks/useTasks.js';
import { useTransition } from 'react';

function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks();
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(() => toggleTask(task.id));
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      startTransition(() => deleteTask(task.id));
    }
  };

  return (
    <li className="task-item">
      <div className="task-item-row">
        <div className="task-item-left">
          <button
            onClick={handleToggle}
            disabled={isPending}
            className="toggle-button"
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed ? (
              <svg className="toggle-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <div className="toggle-dot" />
            )}
          </button>
          
          <div className="task-item-content">
            <p className={`task-title ${task.completed ? 'completed' : ''}`}>
              {task.title}
            </p>
            <p className="task-meta">
              Created {new Date(task.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <button
          onClick={handleDelete}
          disabled={isPending}
          className="delete-button"
          aria-label="Delete task"
        >
          <svg className="delete-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TaskItem;