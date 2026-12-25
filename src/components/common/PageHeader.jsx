
import SearchBar from './SearchBar';
import Filters from './Filters';

export default function PageHeader({
  title,
  description,
  showSearchBar = true,
  showFilters = true,
  filters,
  searchValue,
  onSearchChange,
  children,
}) {
  return (
    <header className="pageHeader">
      <div className="pageHeader-content">
        <h1>{title}</h1>
        <p>{description}</p>
        {showSearchBar && <SearchBar value={searchValue} onChange={onSearchChange} />}
      </div>
      {showFilters && <Filters filters={filters} />}
      {children}
    </header>
  )
}
