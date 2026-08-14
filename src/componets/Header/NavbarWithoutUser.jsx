import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function NavbarWithoutUser() {
  const [show, handleShow] = useState(false);
  const transitionNavBar = () => {
    if (window.scrollY > 100) {
      handleShow(true);
    } else {
      handleShow(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", transitionNavBar);
    return () => {
      window.removeEventListener("scroll", transitionNavBar);
    };
  }, []);

  return (
    <div>
      <header
        className={`fixed z-50 w-full flex items-center py-4 transition duration-500 ease-in-out bg-gradient-to-b from-black/80 via-black/45 to-transparent ${
          show ? "bg-black/85 shadow-[0_10px_30px_rgba(0,0,0,0.45)]" : ""
        }`}
      >
        <div className="w-9/12 md:w-11/12">
          <Link to="/" className="netflix-brand ml-8 cursor-pointer leading-none">
            NETFLIX
          </Link>
        </div>

        <div>
          <Link to="/signin" aria-label="Sign in">
            <div className="netflix-login-icon mr-4 lg:mr-0">N</div>
          </Link>
        </div>
      </header>
    </div>
  );
}

export default NavbarWithoutUser;
