import React from 'react';
import { ShoppingBag, Heart, Search, CircleUserRound } from 'lucide-react';
import './Navbar.css';
import NotificationBar from '../NotificationBar/NotificationBar';
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-light border-bottom py-1 bg-black text-white">
        <div className="container d-flex justify-content-end align-items-center gap-3">
          {/* Language Dropdown */}
          <div className="dropdown">
            <img
              src="/src/assets/PIXI - ENJOY EVERY STEP/download (25).svg"
              alt="English"
              style={{ width: "14px" }}
            />
            <span
              className="dropdown-toggle ms-1"
              role="button"
              data-bs-toggle="dropdown"
            >
              English
            </span>
            <ul className="dropdown-menu">
              <li className="d-flex align-items-center gap-1 px-2 py-1">
                <img
                  src="/src/assets/PIXI - ENJOY EVERY STEP/download (24).svg"
                  alt="عربي"
                  style={{ width: "14px" }}
                />
                <span>العربية</span>
              </li>
            </ul>
          </div>

          {/* Login/Register */}
          <div
            className="d-flex align-items-center gap-1 nav-link "
            style={{ cursor: "pointer" }}
            onMouseEnter={(e) => e.currentTarget.classList.add('text-danger')}
            onMouseLeave={(e) => e.currentTarget.classList.remove('text-danger')}
          >
            <CircleUserRound size={18} />
            <span className='nav-icons '>Login / Register</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg bg-black text-white sticky-top">
        <div className="container">
        <Link className="navbar-brand" to="/">
  <span className="fs-1 fw-bold">Casual</span>
</Link>


          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* Menu Links */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0"> 
             <li className="nav-item">
  <Link className="nav-link" to="/">New Arrivals</Link>
</li>

              <li className="nav-item">
                <Link className="nav-link" to="#">Winter '26</Link>
              </li>

              {/* Dropdown Shoes */}
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" to="#" data-bs-toggle="dropdown">
                  Shoes
                </Link>
                <ul className="dropdown-menu">
                  <li className="dropdown-submenu">
                    <Link className="dropdown-item dropdown-toggle text-danger-hover" to="#">Boots</Link>
                    <ul className="dropdown-menu">
                      <li><Link className="dropdown-item text-danger-hover" to="/halfBoots">Half Boots</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/ankleBoots">Ankle Boots</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/kneeBoots">Knee Boots</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/underkneeBoots">Underknee Boots</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/overkneeBoots">Overknee Boots</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    <Link className="dropdown-item dropdown-toggle text-danger-hover" to="#">Heels</Link>
                    <ul className="dropdown-menu">
                      <li><Link className="dropdown-item text-danger-hover" to="/pumps">Pumps</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/highHeels">High Heels</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    <Link className="dropdown-item dropdown-toggle text-danger-hover" to="/Flats">Flats</Link>
                    <ul className="dropdown-menu">
                      <li><Link className="dropdown-item text-danger-hover" to="/sneakers">Sneakers</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/loafers">Loafers</Link></li>
                      <li><Link className="dropdown-item text-danger-hover" to="/ballerinas">Ballerinas</Link></li>
                    </ul>
                  </li>
                </ul>
              </li>

              {/* Dropdown Bags */}
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" to="#" data-bs-toggle="dropdown">
                  Bags
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item text-danger-hover" to="/handBags">Hand Bags</Link></li>
                  <li><Link className="dropdown-item text-danger-hover" to="/crossbodyBags">Crossbody Bags</Link></li>
                  <li><Link className="dropdown-item text-danger-hover" to="/shoulderBags">Shoulder Bags</Link></li>
                  <li><Link className="dropdown-item text-danger-hover" to="/clutches">Clutches</Link></li>
                  <li><Link className="dropdown-item text-danger-hover" to="/wallets">Wallets</Link></li>
                </ul>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="#">SALE</Link>
              </li>
            </ul>

            {/* Cart Icons */}
            <ul className="navbar-nav flex-row gap-3 nav-icons ms-lg-3 ">
              <li className="nav-item">
                <Link className="nav-link "  to="#"><ShoppingBag /></Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#"><Heart /></Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="#"><Search /></Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

    </>
  );
}
