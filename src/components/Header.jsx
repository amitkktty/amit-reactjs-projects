import React from 'react';
import { NavLink , Link} from 'react-router-dom';

function Header() {
  return (
    <>
      <header className="header">
        <div className="topbar">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-5 col-12">
                <ul className="top-contact text-left float-unset">
                  <li><i className="fa fa-phone"></i>+880 1234 56789</li>
                </ul>
              </div>
              <div className="col-lg-6 col-md-7 col-12">
                <ul className="top-contact"> 
                  <li><i className="fa fa-envelope"></i><a href="mailto:support@yourmail.com">support@yourmail.com</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="header-inner">
          <div className="container">
            <div className="inner">
              <div className="row">
                <div className="col-lg-3 col-md-3 col-12">
                  <div className="logo">
                    <a href="/"><img src="/img/logo.png" alt="#" /></a>
                  </div>
                  <div className="mobile-nav"></div>
                </div>
                <div className="col-lg-7 col-md-9 col-12">
                  <div className="main-menu">
                    <nav className="navigation">
                      <ul className="nav menu">
                        <li>
                          <Link 
                            to="/" 
                            className={({ isActive }) => (isActive ? "active" : "")}
                          >
                            Home
                          </Link>
                        </li>
                        <li>
                          <NavLink 
                            to="/about-us" 
                            className={({ isActive }) => (isActive ? "active" : "")}
                          >
                            About Us
                          </NavLink>
                        </li>
                        <li>
                          <NavLink 
                            to="/services" 
                            className={({ isActive }) => (isActive ? "active" : "")}
                          >
                            Service
                          </NavLink>
                        </li>
                        <li>
                          <NavLink 
                            to="/blogs" 
                            className={({ isActive }) => (isActive ? "active" : "")}
                          >
                            Blogs
                          </NavLink>
                        </li>
                        <li>
                          <NavLink 
                            to="/contact-us" 
                            className={({ isActive }) => (isActive ? "active" : "")}
                          >
                            Contact Us
                          </NavLink>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
                <div className="col-lg-2 col-12">
                  <div className="get-quote">
                    <NavLink to="/book-appointment" className="btn">
                            Book Appointment
                          </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
