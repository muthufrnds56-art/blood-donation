import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiDroplet } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const roleHome = { donor: "/donor", hospital: "/hospital", admin: "/admin" };

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="border-b border-line bg-paper sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
          <FiDroplet className="text-crimson" size={22} />
          LifeLink
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-crimson transition-colors">Home</Link>
          {user && (
            <Link to={roleHome[user.role]} className="hover:text-crimson transition-colors">
              Dashboard
            </Link>
          )}
          {!user ? (
            <>
              <Link to="/login" className="hover:text-crimson transition-colors">Log in</Link>
              <Link to="/register" className="btn-primary px-4 py-2 text-sm">
                Register
              </Link>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-secondary px-4 py-2 text-sm">
              Log out
            </button>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line px-6 py-4 flex flex-col gap-4 text-sm font-medium">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          {user && (
            <Link to={roleHome[user.role]} onClick={() => setOpen(false)}>Dashboard</Link>
          )}
          {!user ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="text-left">Log out</button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
