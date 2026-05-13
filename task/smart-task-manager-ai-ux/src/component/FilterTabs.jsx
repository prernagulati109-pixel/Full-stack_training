import { useContext } from 'react';
import { SearchFilterContext } from './SearchAndFilter.jsx';

function FilterTabs() {
  const { filter, setFilter } = useContext(SearchFilterContext);

  return (
    <div className="filter-tabs">
      {[
        { id: 'all', label: 'All' },
        { id: 'pending', label: 'Pending' },
        { id: 'completed', label: 'Completed' },
      ].map((item) => (
        <button
          key={item.id}
          className={`filter-tab ${filter === item.id ? 'active' : ''}`}
          onClick={() => setFilter(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export { FilterTabs };