import { Heart, Eye } from "lucide-react";
import { useState } from "react";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [selectedSize, setSelectedSize] = useState(null);

  return (
    <div className="card border-0 product-card position-relative">

      {/* Badge */}
      {product.status && (
        <span
          className={`badge position-absolute top-0 start-0 m-2 
          ${product.status === "SALE" ? "bg-danger" : "bg-success"}`}
        >
          {product.status}
        </span>
      )}
      

    {/* Image */}
<div className="position-relative overflow-hidden">
  <img
    src={product.image}
    className="img-fluid product-img main-img"
  />
  <img
    src={product.imageHover}
    className="img-fluid product-img hover-img position-absolute top-0 start-0"
  />

  {/* Icons */}
  <div className="product-actions position-absolute top-50 end-0 translate-middle-y d-flex flex-column">
    <button className="btn btn-light rounded-circle mb-2">
      <Heart size={16} />
    </button>
    <button className="btn btn-light rounded-circle">
      <Eye size={16} />
    </button>
  </div>

  {/* Sizes */}
 {product.sizes && product.sizes.length > 0 && (
  <div className="sizes-hover position-absolute bottom-0 w-100 bg-white py-2 text-center">
    {product.sizes?.map(size => (
      <span
        key={size}
        onClick={() => setSelectedSize(size)}
        className={`border rounded px-2 py-1 mx-1 small ${
          selectedSize === size ? "bg-dark text-white" : ""
        }`}
        style={{ cursor: "pointer" }}
      >
        {size}
      </span>
    ))}
  </div>
)}

</div>

{/* 👇 COLORS برا الصورة */} <div className="d-flex justify-content-center gap-2 mt-2"> {(product.colors || []).map(color => ( <span key={color} title={color} className="border rounded-circle" style={{ width: "14px", height: "14px", backgroundColor: color.toLowerCase(), cursor: "pointer", }} /> ))} </div>


      {/* Info */}
      <div className="mt-2 text-center">
        <h6 className="mb-1">{product.name}</h6>


<div className="mb-0">
    
  {product.status === "SALE" ? (
    <>
      <span className="text-danger fw-bold me-2">
        {product.price} EGP
      </span>
      <span className="text-muted text-decoration-line-through small">
        {product.oldPrice} EGP
      </span>
    </>
  ) : (
    <span className="text-muted">{product.price} EGP</span>
  )}
</div>
      </div>
    </div>
  );
}
