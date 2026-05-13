import { useState, useMemo, useContext } from 'react';
import { SearchFilterContext } from '../component/SearchAndFilter.jsx';

export function useSearchFilter(tasks) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const context = useContext(SearchFilterContext);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      
      const matchesFilter = filter === 'all' || 
                          (filter === 'pending' && !task.completed) ||
                          (filter === 'completed' && task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, searchTerm, filter]);

  return {
    filteredTasks,
    searchTerm,
    setSearchTerm,
    filter,
    setFilter,
  };
}