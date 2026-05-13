// Simulate real backend with delays and failures
export const fakeApi = {
  async fetchTasks() {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return [
      {
        id: '1',
        title: 'Complete React project documentation',
        completed: false,
        createdAt: '2024-01-15T10:30:00Z',
      },
      {
        id: '2',
        title: 'Review pull requests',
        completed: true,
        createdAt: '2024-01-14T14:20:00Z',
      },
      {
        id: '3',
        title: 'Deploy staging environment',
        completed: false,
        createdAt: '2024-01-14T09:15:00Z',
      },
    ];
  },

  async addTask(taskData) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // 10% chance of failure to test error handling
    if (Math.random() < 0.1) {
      throw new Error('Network error while saving task');
    }
    return {
      id: `server-${Date.now()}`,
      ...taskData,
      createdAt: new Date().toISOString(),
      completed: false,
    };
  },

  async toggleTask(taskId, completed) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { id: taskId, completed };
  },

  async deleteTask(taskId) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    // 5% chance of failure
    if (Math.random() < 0.05) {
      throw new Error('Failed to delete task');
    }
  },
};