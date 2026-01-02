import { useMemo, useState } from "react";
import { PRODUCTS } from "../data/products";
import FilterBar from "../Components/Filters/FilterBar";
import FilterSidebar from "../Components/Filters/FilterSidebar";
import ProductGrid from "../Components/ProductGrid/ProductGrid";
import { INITIAL_FILTERS } from "../Components/Filters/filtersConfig";
export default function CategoryPage({
  baseCategory,   // 👈 الجديد
  showSize = true
}) {
const [activeFilter, setActiveFilter] = useState(null);
const [filters, setFilters] = useState({
  ...INITIAL_FILTERS,
  category: baseCategory, // 👈 نبدأ بالكاتيجوري اللي جايين منها
});


  const categoryProducts = useMemo(() => {
    return PRODUCTS.filter(p =>
      filters.category ? p.category === filters.category : true
    );
  }, [filters.category]);

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter(product => {
      if (
        filters.colors.length &&
        !filters.colors.some(c => product.colors?.includes(c))
      ) return false;

      if (
        showSize &&
        filters.sizes.length &&
        !filters.sizes.some(s => product.sizes?.includes(s))
      ) return false;

      if (
        product.price < filters.price.min ||
        product.price > filters.price.max
      ) return false;

      if (filters.status && product.status !== filters.status)
        return false;

      return true;
    });
  }, [categoryProducts, filters, showSize]);

  return (
    <>
      <FilterBar
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        resultsCount={filteredProducts.length}
        setFilters={setFilters}
        showSize={showSize}
      />

      <div className="container-fluid">
        <div className="row">
          {activeFilter && (
            <div className="col-md-3">
              <FilterSidebar
                activeFilter={activeFilter}
                filters={filters}
                setFilters={setFilters}
                products={categoryProducts}
                showSize={showSize}
              />
            </div>
          )}

          <div className={activeFilter ? "col-md-9" : "col-12"}>
            <div className="row">
              {filteredProducts.map(product => (
                <div key={product.id} className="col-md-3 mb-4">
                  <ProductGrid product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
