import { useCallback, useTransition } from 'react';

export function useOptimistic(fn, state) {
  const [isPending, startTransition] = useTransition();

  return useCallback(async (...args) => {
    startTransition(async () => {
      try {
        await fn(...args);
      } catch (error) {
        console.error('Optimistic update failed:', error);
        // Rollback happens automatically via reducer
      }
    });
  }, [fn, startTransition]);
}