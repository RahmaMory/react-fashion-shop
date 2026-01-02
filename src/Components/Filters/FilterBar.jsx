import { INITIAL_FILTERS } from "./filtersConfig";

export default function FilterBar({
  activeFilter,
  setActiveFilter,
  resultsCount,
  setFilters,
  showSize = true,
}) {
 const filters = ["Categories", "Color", "Price", "Status"];
if (showSize) filters.splice(2, 0, "Size");


  return (
    <div className="container py-3 border-bottom">
      <div className="d-flex flex-wrap align-items-center gap-3">
        <span className="fw-bold">Filter by:</span>

        {filters.map(filter => (
          <button
            key={filter}
            className={`btn btn-sm btn-link p-0 ${
              activeFilter === filter ? "text-danger fw-bold" : ""
            }`}
            onClick={() =>
              setActiveFilter(activeFilter === filter ? null : filter)
            }
          >
            {filter}
          </button>
        ))}

       <button
  className="btn btn-sm btn-outline-secondary ms-3"
  onClick={() => {
    setActiveFilter(null);
    setFilters(prev => ({
      ...INITIAL_FILTERS,
      category: prev.category,
    }));
  }}
>
  Clear all
</button>


        <span className="ms-auto text-muted small">
          {resultsCount} results
        </span>
      </div>
    </div>
  );
}
