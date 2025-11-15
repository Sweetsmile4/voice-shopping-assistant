import React from "react";
import "./Sidebar.css";
import { Home, Mic, ShoppingCart, Settings } from "lucide-react";

export default function Sidebar({ open, toggleSidebar }) {
  return (
    <div className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2>Menu</h2>
        <button className="close-btn" onClick={toggleSidebar}>✖</button>
      </div>

      <div className="menu-items">
        <button className="menu-btn">
          <Home size={20} /> Home
        </button>

        <button className="menu-btn">
          <ShoppingCart size={20} /> My List
        </button>

        <button className="menu-btn">
          <Mic size={20} /> Voice Commands
        </button>

        <button className="menu-btn">
          <Settings size={20} /> Settings
        </button>
      </div>
    </div>
  );
}
