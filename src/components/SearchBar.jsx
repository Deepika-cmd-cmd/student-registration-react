export default function SearchBar({ searchQuery, onSearchChange, totalCount }) {
return (
<div className="toolbar">
  <input
    type="search"
    className="search-input"
    value={searchQuery}
    onChange={(e) => onSearchChange(e.target.value)}
    placeholder="Search by name, reg no, or department..."
  />
  <span className="count-badge">{totalCount} Students</span>
</div>
);
}
