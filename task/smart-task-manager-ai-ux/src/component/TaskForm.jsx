import { useId } from 'react';

function TaskForm({ action, isPending, error }) {
  const formId = useId();
  const inputId = useId();
  const labelId = useId();

  return (
    <form action={action} className="card form-card">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor={inputId} id={labelId} className="form-label">
            Add new task
          </label>
          <input
            id={inputId}
            name="title"
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            aria-describedby={error ? `${formId}-error` : undefined}
            aria-invalid={!!error}
            disabled={isPending}
            required
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary"
          aria-label="Add task"
        >
          {isPending ? (
            <>
              <div className="spinner" />
              Adding...
            </>
          ) : (
            'Add Task'
          )}
        </button>
      </div>

      {error && (
        <div id={`${formId}-error`} className="form-error">
          {error}
        </div>
      )}
    </form>
  );
}

export default TaskForm;
