import { createContext, useState } from 'react';
import { FilterTabs } from './FilterTabs.jsx';
import { SearchInput } from './SearchInput.jsx';

export const SearchFilterContext = createContext({
  searchTerm: '',
  setSearchTerm: () => {},
  filter: 'all',
  setFilter: () => {},
});

export default function SearchAndFilter({ children }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  return (
    <SearchFilterContext.Provider
      value={{ searchTerm, setSearchTerm, filter, setFilter }}
    >
      <div className="card filter-card">
        <div className="filter-header">
          <SearchInput />
          <FilterTabs />
        </div>
        {children}
      </div>
    </SearchFilterContext.Provider>
  );
}
