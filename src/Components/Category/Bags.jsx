import React from 'react'
import { Link } from 'react-router-dom';

export default function Bags() {
 const Bags = [
  {
    name: 'Hand Bags',
    img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_21_Hand_bags_533x.jpg',
    link: '/handBags',
  },
  {
    name: 'Shoulder Bags',
    img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_22_Shoulder_bag_533x.jpg',
    link: '/shoulderBags',
  },
  {
    name: 'Crossbody Bags',
    img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_23_Crossbody_bag_533x.jpg',
    link: '/crossbodyBags',
  },
];

  return (
    <>
    <div className="container-fluid bg-light py-5 mb-4">
      <div className="row text-center">
        <div className="col-12 text-center">
  <h1 className="section-title">BAGS</h1>
</div>

        {Bags.map((cat, index) => (
          <div key={index} className="col-12 col-md-4 col-sm-6 mt-5 d-flex justify-content-center">
            <Link to={cat.link} className="category-card text-decoration-none text-dark">
              <div className="position-relative overflow-hidden rounded">
                <img src={cat.img} alt={cat.name} className="img-fluid category-img" />
                {/* <div className="category-overlay d-flex justify-content-center align-items-center">
                  <i className="bi bi-zoom-in fs-1 text-white"></i>
                </div> */}
              </div>
              <h5 className="fw-bold text-center mt-3">{cat.name}</h5>
            </Link>
          </div>
        ))}
      </div>
    </div>


      
    </>
  )
}

