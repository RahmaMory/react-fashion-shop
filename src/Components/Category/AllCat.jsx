import React from 'react';
import './AllCat.css';
import { Link } from 'react-router-dom';

export default function AllCat() {
  const categories = [
    {
      name: 'Ankle Boots',
      img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_133_boot_1_739aee7b-b5b6-47ba-aa29-eaf163a8feed_940x.png',
link: '/ankleBoots'
    },
    {
      name: 'Pumps',
      img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_164_heels_1_7edf2209-c25e-4cd4-b8e7-8f41630c07e8_940x.webp',
link: '/pumps'
    },
    {
      name: 'Sneakers',
      img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_203_Sneakers_1850x.jpg',
      link: '/sneakers',
    },
    {
      name: 'Flats',
      img: '/src/assets/PIXI - ENJOY EVERY STEP/imgi_234_loafers_1_940x.webp',
      link: '/flats',
    },
  ];

  return (
    <div className="container-fluid bg-light py-5 mb-4">
      <div className="row text-center">
        <div className="col-12 text-center">
          <h1 className="text-danger">Our Products</h1>
          <p className="fw-semibold">
            Explore our diverse range of products across various categories
          </p>
        </div>

        {categories.map((cat, index) => (
          <div key={index} className="col-12 col-md-6 mt-5 d-flex justify-content-center">
            <Link to={cat.link} className="category-card text-decoration-none text-dark">
              <div className="position-relative overflow-hidden rounded">
                <img src={cat.img} alt={cat.name} className="img-fluid category-img" />
                <div className="category-overlay d-flex justify-content-center align-items-center">
                  <i className="bi bi-zoom-in fs-1 text-white"></i>
                </div>
              </div>
              <h5 className="fw-bold text-center mt-3">{cat.name}</h5>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
