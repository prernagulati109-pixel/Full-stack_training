import { useId, useEffect } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import { useActionState } from 'react';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';
import SearchAndFilter from './SearchAndFilter.jsx';

function TaskManager() {
  const managerId = useId();
  const { tasks, loading, error, fetchTasks, addTask } = useTasks();

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Form action with useActionState (React 19 pattern)
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const title = formData.get('title');
      if (!title?.trim()) {
        return { ...prevState, error: 'Task title is required' };
      }

      try {
        await addTask({ title: title.trim() });
        return { error: null };
      } catch (error) {
        return { error: error.message };
      }
    },
    { error: null }
  );

  return (
    <section className="task-manager" id={managerId}>
      <TaskForm
        action={formAction}
        isPending={isPending || loading}
        error={state.error}
      />

      {error && <div className="error-banner">{error}</div>}

      <SearchAndFilter>
        <TaskList tasks={tasks} loading={loading} />
      </SearchAndFilter>
    </section>
  );
}

export default TaskManager;