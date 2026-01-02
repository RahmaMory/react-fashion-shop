import { Facebook, FacebookIcon, Mail, Phone } from 'lucide-react';
import React from 'react';

export default function Footer() {
  return (
    <div className="container-fluid bg-black text-white py-5 mt-5">
                <hr className="border-secondary opacity-50 mb-5" />
      <div className="container">
        <div className="row mt-5">
          {/* Logo & Contact */}
          <div className="col-md-4 mb-4">
            <img
              src="/src/assets/PIXI - ENJOY EVERY STEP/Logo.png"
              style={{ width: '50%', height: 'auto' }}
              alt="Logo"
            />
            <p className="text-uppercase mt-4">Enjoy Every Step</p>
            <p>
              <Phone className="me-2" /> +2 01022066658
            </p>
            <p>
              <Mail className="me-2" /> info@casual-eg.com
            </p>
          </div>

          {/* Links */}
         <div className="col-md-8">
  <div className="row g-5">

    <div className="col-6 col-lg-2">
      <h5>Shoes</h5>
      <ul className="list-unstyled mt-3">
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Boots</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Heels</a></li>
        <li><a href="#" className="text-white text-decoration-none">Flats</a></li>
      </ul>
    </div>

    <div className="col-6 col-lg-2">
      <h5>Bags</h5>
      <ul className="list-unstyled mt-3">
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Handbags</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Shoulder Bags</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Backpacks</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Crossbody</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Waist Bags</a></li>
        <li><a href="#" className="text-white text-decoration-none">Wallets</a></li>
      </ul>
    </div>

    <div className="col-6 col-lg-2 ">
      <h5>Customer Care</h5>
      <ul className="list-unstyled mt-3">
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Contact Us</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">FAQs</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Our Branches</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Return & Exchange</a></li>
        <li className="mb-2"><a href="#" className="text-white text-decoration-none">Shipping Policy</a></li>
        <li><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
      </ul>
    </div>

    <div className="col-12 col-lg-5">
      <h5>Follow Us</h5>

      <ul className="list-unstyled d-flex gap-3 mt-3 mb-4">
        <li><img src="/src/assets/PIXI - ENJOY EVERY STEP/instagram.svg" alt="" /></li>
        <li><img src="/src/assets/PIXI - ENJOY EVERY STEP/facebook.svg" alt="" /></li>
        <li><img src="/src/assets/PIXI - ENJOY EVERY STEP/twitter.svg" alt="" /></li>
      </ul>

      <h5 className="mb-3">SIGN UP & SAVE</h5>
      <p className="small">
        Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
      </p>

      <div className="input-group mt-3">
        <input
          type="email"
          className="form-control border-secondary"
          placeholder="Enter your email"
        />
        <button className="btn btn-danger px-3 " type='submit'>Subscribe</button>
      </div>
    </div>

  </div>
</div>

        </div>
        
      </div>
      <hr className="border-secondary opacity-25 my-4" />

<div className="text-center small text-secondary">
  © {new Date().getFullYear()} Casual – Enjoy Every Step. All rights reserved.
</div>

    </div>
  );
}
