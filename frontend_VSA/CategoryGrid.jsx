import React from "react";
import "./CategoryGrid.css";
import {
  Apple,
  Coffee,
  Milk,
  Carrot,
  Beef,
  Sandwich,
  Candy,
  Beer
} from "lucide-react";

export default function CategoryGrid({ onAdd }) {
  const categories = [
    { label: "Fruits", icon: <Apple size={30} />, item: "apple", category: "fruits", color: "#ff9f43" },
    { label: "Dairy", icon: <Milk size={30} />, item: "milk", category: "dairy", color: "#6c5ce7" },
    { label: "Vegetables", icon: <Carrot size={30} />, item: "carrot", category: "vegetables", color: "#00b894" },
    { label: "Meat", icon: <Beef size={30} />, item: "chicken", category: "meat", color: "#d63031" },
    { label: "Snacks", icon: <Candy size={30} />, item: "chips", category: "snacks", color: "#fd79a8" },
    { label: "Drinks", icon: <Beer size={30} />, item: "juice", category: "drinks", color: "#0984e3" },
    { label: "Bakery", icon: <Sandwich size={30} />, item: "bread", category: "bakery", color: "#e17055" },
    { label: "Coffee", icon: <Coffee size={30} />, item: "coffee", category: "beverages", color: "#6d4c41" }
  ];

  return (
    <div className="category-container glass slide-up">
      <h2>Browse Categories</h2>

      <div className="category-grid">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="category-card"
            style={{ background: cat.color }}
            onClick={() => onAdd(cat.item, 1, cat.category)}
          >
            <div className="icon">{cat.icon}</div>
            <div className="label">{cat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
