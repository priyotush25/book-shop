
import React, { useState, useRef, useEffect } from "react";
import Container from "./Container";
import { Link, NavLink, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, loading, logout } = useAuth();

  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout function
  const handleLogout = async () => {
    try {
      await logout();

      setDropdownOpen(false);
      setMenuOpen(false);

      toast.success("Logout successful!");

      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  };

  // NavLink style
  const navLinkClass = ({ isActive }) =>
    `font-semibold transition ${
      isActive
        ? "text-blue-400"
        : "text-white hover:text-blue-400"
    }`;

  return (
    <nav className="bg-blue-950 py-3 shadow-lg">
      <Container className="flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-3xl md:text-4xl font-black text-white">
            BookShop
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/books" className={navLinkClass}>
            Books
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {loading ? (
            <p className="text-white text-sm">Loading...</p>
          ) : user ? (

            /* User Profile Dropdown */
            <div className="relative" ref={dropdownRef}>

              {/* Only Profile Image */}
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-11 h-11 rounded-full border-2 border-white overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-label="Open profile menu"
                aria-expanded={dropdownOpen}
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-xl font-bold">
                    {user.displayName?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 top-14 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">

                  {/* User Information */}
                  <div className="px-4 py-4 border-b border-gray-200">
                    <p className="font-bold text-gray-800">
                      {user.displayName || "User"}
                    </p>

                    <p className="text-sm text-gray-500 break-all">
                      {user.email}
                    </p>
                  </div>

                  {/* Dropdown Links */}
                  <div className="py-2">

                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                    >
                      Dashboard
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition"
                    >
                      Logout
                    </button>

                  </div>

                </div>
              )}

            </div>

          ) : (

            /* Login / Register */
            <div className="hidden md:flex items-center gap-3">

              <Link
                to="/login"
                className="text-white font-semibold hover:text-blue-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold transition"
              >
                Register
              </Link>

            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </Container>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-blue-900 mt-3 px-5 py-5 space-y-4">

          <NavLink
            to="/"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/books"
            className={`${navLinkClass} block`}
            onClick={() => setMenuOpen(false)}
          >
            Books
          </NavLink>

          <NavLink
            to="/about"
            className={`${navLinkClass} block`}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>

          {!loading && !user && (
            <div className="flex flex-col gap-3 border-t border-blue-700 pt-4">

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="text-white font-semibold"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="bg-blue-600 text-white text-center py-2 rounded-md"
              >
                Register
              </Link>

            </div>
          )}

        </div>
      )}
    </nav>
  );
};

export default Navbar;
