const STATUSES = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function SearchFilter({ search, filterStatus, onSearchChange, onFilterChange, hideStatusFilter }) {
  return (
    <div className="search-filter">
      <input
        className="search-input"
        type="text"
        placeholder="Search by company or role..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {!hideStatusFilter && (
        <select
          className="filter-select"
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
          ))}
        </select>
      )}
    </div>
  );
}
