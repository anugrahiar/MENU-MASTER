import { useEffect, useState, useRef } from "react";
import axios from "axios";
import DishCard from "./components/DishCard";
import "./App.css";

const API = "http://localhost:5000";

export default function App() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const wsRef = useRef(null);

  useEffect(() => {
    axios.get(`${API}/api/dishes`).then((res) => {
      setDishes(res.data);
      setLoading(false);
    });

    const ws = new WebSocket("ws://localhost:5000");
    wsRef.current = ws;
    ws.onmessage = (event) => {
      const { type, dish } = JSON.parse(event.data);
      if (type === "DISH_UPDATED") {
        setDishes((prev) =>
          prev.map((d) => (d.dishId === dish.dishId ? dish : d))
        );
      }
    };
    return () => ws.close();
  }, []);

  const handleToggle = async (dishId) => {
    const res = await axios.patch(`${API}/api/dishes/${dishId}/toggle`);
    setDishes((prev) =>
      prev.map((d) => (d.dishId === dishId ? res.data : d))
    );
  };

  const published = dishes.filter((d) => d.isPublished).length;
  const filtered = filter === "all" ? dishes
    : filter === "published" ? dishes.filter((d) => d.isPublished)
    : dishes.filter((d) => !d.isPublished);

  return (
    <div className="app">
     
      <header className="header">
        <div className="logo-row">
          <span className="logo-icon">🔥</span>
          <h1 className="logo-text">Menu<span className="accent">Master</span></h1>
        </div>
        <p className="tagline">Street Food. Real Flavors. Your Menu.</p>

        
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-number">{dishes.length}</span>
            <span className="stat-label">Total Dishes</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number" style={{ color: "#22c55e" }}>{published}</span>
            <span className="stat-label">Published</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number" style={{ color: "#ef4444" }}>{dishes.length - published}</span>
            <span className="stat-label">Hidden</span>
          </div>
        </div>

       
        <div className="filter-tabs">
          {["all", "published", "unpublished"].map((f) => (
            <button
              key={f}
              className={`tab ${filter === f ? "tab-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </header>

      
      {loading ? (
        <div className="loading">
          <span className="loading-icon">🍳</span>
          <p>Firing up the kitchen...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="loading">
          <span className="loading-icon">🫙</span>
          <p>No dishes here.</p>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((dish) => (
            <DishCard key={dish.dishId} dish={dish} onToggle={handleToggle} />
          ))}
        </div>
      )}

      <footer className="footer">
        © 2025 MenuMaster — Built for the streets 🔥
      </footer>
    </div>
  );
}