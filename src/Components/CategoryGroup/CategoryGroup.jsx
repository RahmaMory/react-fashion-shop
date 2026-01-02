import { INITIAL_FILTERS } from "../Filters/filtersConfig";

export default function CategoryGroup({ group, filters, setFilters }) {
  return (
    <div className="mb-3">
      <h6 className="fw-bold">{group.title}</h6>

      {group.items.map(item => {
        const isActive = filters.category === item;

        return (
          <div
            key={item}
            className={`category-item ${
              isActive ? "text-danger fw-bold" : ""
            }`}
           onClick={() =>
  setFilters(prev => ({
    ...INITIAL_FILTERS,
    category: isActive ? null : item,
  }))
}

            style={{ cursor: "pointer" }}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}
