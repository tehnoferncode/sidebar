import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import "../styles/sidebar.css";

function AdminLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // ✅ Route change पर mobile sidebar auto-close
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // ✅ ESC press पर close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="layout">
      {/* Overlay (mobile) */}
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="logo">TF</div>
          <div>
            <div className="brandTitle">Technofern Admin</div>
            <div className="brandSub">Responsive Sidebar</div>
          </div>
        </div>

        <nav className="menu">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "item active" : "item")}
          >
            <span className="icon">📊</span> Dashboard
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) => (isActive ? "item active" : "item")}
          >
            <span className="icon">👥</span> Users (Local CRUD)
          </NavLink>

          <NavLink
            to="/api-crud"
            className={({ isActive }) => (isActive ? "item active" : "item")}
          >
            <span className="icon">🌐</span> API CRUD
          </NavLink>
        </nav>

        <div className="sidebarFooter">
          <button className="sidebarBtn" onClick={() => alert("Add settings here")}>
            ⚙️ Settings
          </button>
          <button className="sidebarBtn danger" onClick={() => alert("Logout logic here")}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="main">
        <header className="topbar">
          <button className="hamburger" onClick={() => setOpen(true)}>
            ☰
          </button>

          <div className="topbarTitle">
            {location.pathname.replace("/", "").toUpperCase() || "DASHBOARD"}
          </div>

          <div className="topbarRight">
            <span className="pill">Role: Admin</span>
          </div>
        </header>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
