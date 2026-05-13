import { useReducer, useEffect, useCallback, useTransition } from 'react';
import { fakeApi } from '../utils/api.js';
import { useOptimistic } from './useOptimistic.js';

// Action types
const FETCH_TASKS = 'FETCH_TASKS';
const FETCH_TASKS_SUCCESS = 'FETCH_TASKS_SUCCESS';
const FETCH_TASKS_ERROR = 'FETCH_TASKS_ERROR';
const ADD_TASK = 'ADD_TASK';
const ADD_TASK_SUCCESS = 'ADD_TASK_SUCCESS';
const ADD_TASK_ERROR = 'ADD_TASK_ERROR';
const TOGGLE_TASK = 'TOGGLE_TASK';
const TOGGLE_TASK_SUCCESS = 'TOGGLE_TASK_SUCCESS';
const TOGGLE_TASK_ERROR = 'TOGGLE_TASK_ERROR';
const DELETE_TASK = 'DELETE_TASK';
const DELETE_TASK_SUCCESS = 'DELETE_TASK_SUCCESS';
const DELETE_TASK_ERROR = 'DELETE_TASK_ERROR';

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  optimisticTasks: new Map(),
};

function tasksReducer(state, action) {
  switch (action.type) {
    case FETCH_TASKS:
      return { ...state, loading: true, error: null };
    case FETCH_TASKS_SUCCESS:
      return { ...state, tasks: action.payload, loading: false };
    case FETCH_TASKS_ERROR:
      return { ...state, loading: false, error: action.payload };
    
    case ADD_TASK:
      return {
        ...state,
        optimisticTasks: new Map(state.optimisticTasks).set(
          action.payload.id,
          action.payload
        ),
      };
    case ADD_TASK_SUCCESS:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
        optimisticTasks: new Map(
          Array.from(state.optimisticTasks.entries()).filter(
            ([id]) => id !== action.payload.id
          )
        ),
      };
    case ADD_TASK_ERROR:
      return {
        ...state,
        optimisticTasks: new Map(
          Array.from(state.optimisticTasks.entries()).filter(
            ([id]) => id !== action.payload.id
          )
        ),
      };

    case TOGGLE_TASK:
      return {
        ...state,
        optimisticTasks: new Map(state.optimisticTasks).set(
          action.payload.id,
          { ...action.payload }
        ),
      };
    case TOGGLE_TASK_SUCCESS:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
        optimisticTasks: new Map(
          Array.from(state.optimisticTasks.entries()).filter(
            ([id]) => id !== action.payload.id
          )
        ),
      };

    case DELETE_TASK:
      return {
        ...state,
        optimisticTasks: new Map(state.optimisticTasks).set(
          action.payload.id,
          { ...action.payload, deleted: true }
        ),
      };
    case DELETE_TASK_SUCCESS:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
        optimisticTasks: new Map(
          Array.from(state.optimisticTasks.entries()).filter(
            ([id]) => id !== action.payload.id
          )
        ),
      };

    default:
      return state;
  }
}

export function useTasks() {
  const [state, dispatch] = useReducer(tasksReducer, initialState);
  const [isPending, startTransition] = useTransition();

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    startTransition(() => {
      dispatch({ type: FETCH_TASKS });
    });

    try {
      const tasks = await fakeApi.fetchTasks();
      dispatch({ type: FETCH_TASKS_SUCCESS, payload: tasks });
    } catch (error) {
      dispatch({ type: FETCH_TASKS_ERROR, payload: error.message });
    }
  }, [dispatch]);

  // Add task with optimistic updates
  const addTask = useOptimistic(
    async (taskData) => {
      const optimisticTask = {
        id: `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        ...taskData,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      dispatch({ type: ADD_TASK, payload: optimisticTask });
      
      try {
        const savedTask = await fakeApi.addTask(taskData);
        dispatch({ type: ADD_TASK_SUCCESS, payload: savedTask });
        return savedTask;
      } catch (error) {
        dispatch({ type: ADD_TASK_ERROR, payload: optimisticTask });
        throw error;
      }
    },
    state
  );

  // Toggle task
  const toggleTask = useOptimistic(
    async (taskId) => {
      const task = state.tasks.find((t) => t.id === taskId) || 
                   Array.from(state.optimisticTasks.values()).find(t => t.id === taskId);
      
      if (!task) return;

      const updatedTask = { ...task, completed: !task.completed };

      dispatch({ type: TOGGLE_TASK, payload: updatedTask });

      try {
        const savedTask = await fakeApi.toggleTask(taskId, !task.completed);
        dispatch({ type: TOGGLE_TASK_SUCCESS, payload: savedTask });
        return savedTask;
      } catch (error) {
        throw error;
      }
    },
    state
  );

  // Delete task
  const deleteTask = useOptimistic(
    async (taskId) => {
      dispatch({ type: DELETE_TASK, payload: { id: taskId } });

      try {
        await fakeApi.deleteTask(taskId);
        dispatch({ type: DELETE_TASK_SUCCESS, payload: { id: taskId } });
      } catch (error) {
        throw error;
      }
    },
    state
  );

  const allTasks = [
    ...state.tasks,
    ...Array.from(state.optimisticTasks.values()),
  ].filter(task => !task.deleted);

  return {
    tasks: allTasks,
    loading: state.loading || isPending,
    error: state.error,
    fetchTasks,
    addTask,
    toggleTask,
    deleteTask,
  };
}