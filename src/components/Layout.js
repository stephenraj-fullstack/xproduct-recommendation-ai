import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness6Icon from "@mui/icons-material/Brightness6";
import Sidebar from "./Sidebar";

function Layout({ theme, onToggleTheme, onNewChat }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`app ${theme}`}>
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNewChat={onNewChat}
      />
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <div className="content">
        <header className="header">
          <button
            type="button"
            className="menu-button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>

          <h1>Product Recommendation AI</h1>

          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle theme"
            onClick={onToggleTheme}
          >
            <span>{theme === "light" ? "Light" : "Dark"}</span>
            <Brightness6Icon />
          </button>
        </header>

        <main className="main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;