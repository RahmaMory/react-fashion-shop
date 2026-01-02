// import { useState, useMemo } from "react";
// import FilterBar from "../../Filters/FilterBar";
// import FilterSidebar from "../../Filters/FilterSidebar";
// import ProductCard from "../../ProductGrid/ProductGrid";

// const PRODUCTS = [
  
// ];

// export default function AnkleBoots() {
//   const products = PRODUCTS; // 👈 كده products مش undefined

//   const [activeFilter, setActiveFilter] = useState(null);
//   const [filters, setFilters] = useState({
//   category: null,
//   colors: [],
//   sizes: [],
//   price: { min: 0, max: 5000 }, 
//   status: null,
// });


// const filteredProducts = useMemo(() => {
//   return products.filter(product => {

//     // CATEGORY
//     if (filters.category && product.category !== filters.category) {
//       return false;
//     }

//     // COLORS
//     if (
//       filters.colors.length &&
//       !filters.colors.some(color => product.colors?.includes(color))
//     ) {
//       return false;
//     }

//     // SIZES
//     if (
//       filters.sizes.length &&
//       !filters.sizes.some(size => product.sizes.includes(size))
//     ) {
//       return false;
//     }

//     // ✅ السعر الحقيقي (بعد الخصم لو SALE)
//     if (
//   product.price < filters.price.min ||
//   product.price > filters.price.max
// ) return false;


//     // STATUS
//     if (filters.status && product.status !== filters.status) {
//       return false;
//     }

//     return true;
//   });
// }, [products, filters]);


//   return (
//     <>
//     <div className="col-md-12 col-md-3 mb-3">
   
//       <FilterBar
//         activeFilter={activeFilter}
//         setActiveFilter={setActiveFilter}
//         resultsCount={filteredProducts.length}
//           setFilters={setFilters}

//       />
//  </div>
//       <div className="container-fluid">
//         <div className="row">
//           {activeFilter && (
//             <div className="col-md-3">
//              <FilterSidebar
//   activeFilter={activeFilter}
//   filters={filters}
//   setFilters={setFilters}
//   products={products}
//   showSize={true}
// />


//             </div>
//           )}

//           <div className={activeFilter ? "col-12 col-md-9" : "col-12"}>
//             <div className="row">
//   {filteredProducts.map(product => (
//     <div key={product.id} className="col-md-3 mb-4">
//       <ProductCard product={product} />
//     </div>
//   ))}
// </div>

//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import CategoryPage from "../../../pages/CategoryPage";

export default function AnkleBoots() {
  return <CategoryPage baseCategory="Ankle Boots" showSize={true} />;
}

