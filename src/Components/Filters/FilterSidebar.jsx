import React from 'react';
import './FilterSidebar.css';
import CategoryGroup from '../CategoryGroup/CategoryGroup';
export default function FilterSidebar({
  activeFilter,
  filters,
  setFilters,
  products,
  showSize = true,
  showCategory = true,
}) 
 {
  if (!products || products.length === 0) {
    return <p className="text-muted">No data</p>;
  }

  /* ================= COLORS ================= */
  if (activeFilter === "Color") {
    const colors = [...new Set(products.flatMap(p => p.colors || []))];

    return (
      <div>
        <h6 className="fw-bold mb-3">Colors</h6>

        <div className="d-flex flex-wrap">
          {colors.map(color => {
            const isActive = filters.colors.includes(color);

            return (
              <span
                key={color}
                onClick={() =>
                  setFilters(prev => ({
                    ...prev,
                    colors: isActive
                      ? prev.colors.filter(c => c !== color)
                      : [...prev.colors, color],
                  }))
                }
                className={`rounded-circle border me-2 mb-2 ${
                  isActive ? "border-dark border-2" : ""
                }`}
                style={{
                  width: "26px",
                  height: "26px",
                  backgroundColor: color.toLowerCase(),
                  cursor: "pointer",
                }}
                title={color}
              />
            );
          })}
        </div>
      </div>
    );
  }

  /* ================= SIZE ================= */
  if (activeFilter === "Size" && showSize) {
    const sizes = [...new Set(products.flatMap(p => p.sizes))].sort();

    return (
      <div>
        <h6 className="fw-bold mb-3">Sizes</h6>

        <div className="d-flex flex-wrap gap-2">
          {sizes.map(size => {
            const isActive = filters.sizes.includes(size);

            return (
              <span
                key={size}
                onClick={() =>
                  setFilters(prev => ({
                    ...prev,
                    sizes: isActive
                      ? prev.sizes.filter(s => s !== size)
                      : [...prev.sizes, size],
                  }))
                }
                className={`px-3 py-1 border rounded ${
                  isActive
                    ? "bg-dark text-white border-dark"
                    : "bg-white text-dark"
                }`}
                style={{ cursor: "pointer" }}
              >
                {size}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

/* ================= CATEGORY ================= */
if (activeFilter === "Categories") {
  const CATEGORY_TREE = [
    {
      title: "Shoes",
      items: [
        "Pumps",
        "High Heels",
        "Sneakers",
        "Loafers",
        "Ballerinas",
      ],
    },
    {
      title: "Bags",
      items: [
        "Hand Bags",
        "Crossbody Bags",
        "Shoulder Bags",
        "Clutches",
        "Wallet",
      ],
    },
    {
      title: "WINTER",
      items: [
        "Ankle Boots",
        "Half Boots",
        "Knee Boots",
        "Overknee Boots",
      ],
    },
  ];

  return (
    <div className="category-tree">
      {CATEGORY_TREE.map(group => (
        <CategoryGroup
          key={group.title}
          group={group}
          filters={filters}
          setFilters={setFilters}
        />
      ))}
    </div>
  );
}



/* ================= PRICE ================= */
if (activeFilter === "Price") {
  const MIN = 0;
  const MAX = 5000;

  const handleMinChange = (e) => {
    const value = Math.min(+e.target.value, filters.price.max - 100);
    setFilters(prev => ({
      ...prev,
      price: { ...prev.price, min: value },
    }));
  };

  const handleMaxChange = (e) => {
    const value = Math.max(+e.target.value, filters.price.min + 100);
    setFilters(prev => ({
      ...prev,
      price: { ...prev.price, max: value },
    }));
  };

  return (
    <div>
      <h6 className="fw-bold mb-3">Price</h6>

      {/* SLIDER */}
      <div className="price-slider position-relative mb-3">
        <input
          type="range"
          min={MIN}
          max={MAX}
          value={filters.price.min}
          onChange={handleMinChange}
          className="range range-min"
        />

        <input
          type="range"
          min={MIN}
          max={MAX}
          value={filters.price.max}
          onChange={handleMaxChange}
          className="range range-max"
        />

        {/* TRACK */}
        <div className="slider-track"></div>
        <div
          className="slider-range"
          style={{
            left: `${(filters.price.min / MAX) * 100}%`,
            right: `${100 - (filters.price.max / MAX) * 100}%`,
          }}
        />
      </div>

      {/* VALUES */}
      <div className="d-flex justify-content-between small text-muted">
        <span>{filters.price.min} EGP</span>
        <span>{filters.price.max} EGP</span>
      </div>
    </div>
  );
}


  /* ================= STATUS ================= */
  if (activeFilter === "Status") {
    return (
      <div>
        <h6 className="fw-bold mb-3">Status</h6>

        {["NEW", "SALE"].map(status => (
          <div key={status} className="form-check">
            <input
              type="radio"
              name="status"
              className="form-check-input"
              checked={filters.status === status}
              onChange={() =>
                setFilters(prev => ({ ...prev, status }))
              }
            />
            <label className="form-check-label">{status}</label>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
