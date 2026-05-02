import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

import bg from "../assets/forecast.jpg";

export default function Forecast() {
  const location = useLocation();

  const today = new Date().toISOString().split("T")[0];

  const [data, setData] = useState([]);
  const [kpi, setKpi] = useState({});

  // ✅ NEW FILTER STATE (ADDED)
  const [filters, setFilters] = useState({
    start: today,
    end: "2030-12-31",
    country: "All"
  });

  // ✅ UPDATED FETCH (ADDED DATE SUPPORT)
  const fetchForecast = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/forecast?country=${filters.country}&start=${filters.start}&end=${filters.end}`
    );

    setData(res.data.trend.slice(0, 200));
    setKpi(res.data.kpi);
  };

  useEffect(() => {
    fetchForecast();
  }, []);

  return (
    <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>

      {/* BACKGROUND */}
      <div style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        backgroundImage: "url('https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "brightness(0.6)"
      }} />

      {/* SNOWFALL EFFECT */}
      <div className="snow-container">
        {[...Array(80)].map((_, i) => (
          <div key={i} className="snowflake" style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 5}s`,
            animationDelay: `${Math.random() * 5}s`,
            fontSize: `${10 + Math.random() * 10}px`
          }} />
        ))}
      </div>

      <div style={{ display: "flex", height: "100%", position: "relative", zIndex: 2 }}>

        {/* SIDEBAR */}
        <div style={{ width: "230px", background: "rgba(255,255,255,0.9)", padding: "20px" }}>
          <h2>🌍 TravelSense AI</h2>

          <Link to="/dashboard" style={location.pathname === "/dashboard" ? active : link}>Dashboard</Link>
          <Link to="/forecast" style={location.pathname === "/forecast" ? active : link}>Forecast</Link>
          <Link to="/traffic" style={link}>Traffic</Link>
          <Link to="/revenue" style={link}>Revenue</Link>
          <Link to="/history" style={link}>History</Link>
          <Link to="/ai" style={link}>AI Prediction</Link>

          <Link to="/" style={logoutBtn}>
            🚪 Logout
          </Link>
        </div>

        {/* CONTENT */}
        <div style={{ flex: 1, padding: "20px" }}>

          {/* 🔥 FILTER BAR (ADDED FEATURE) */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Forecast</h2>

            <div style={{ display: "flex", gap: "10px" }}>

              <input
                type="date"
                value={filters.start}
                onChange={e => setFilters({ ...filters, start: e.target.value })}
              />

              <input
                type="date"
                value={filters.end}
                onChange={e => setFilters({ ...filters, end: e.target.value })}
              />

              <select
                value={filters.country}
                onChange={e => setFilters({ ...filters, country: e.target.value })}
              >
                <option>All</option>
                <option>India</option>
                <option>USA</option>
                <option>Dubai</option>
                <option>Bali</option>
                <option>Thailand</option>
              </select>

              <button onClick={fetchForecast}>Apply</button>

            </div>
          </div>

          {/* KPI (UNCHANGED) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "10px" }}>
            <Card title="Visitors" value={kpi.visitors}/>
            <Card title="Bookings" value={kpi.bookings}/>
            <Card title="Revenue" value={`₹${kpi.revenue}`}/>
            <Card title="AOV" value={`₹${kpi.aov}`}/>
            <Card title="Conversion" value={`${kpi.conversion}%`}/>
          </div>

          {/* CHART (UNCHANGED) */}
          <div style={{ background:"white", padding:"20px", marginTop:"20px", borderRadius:"10px" }}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <XAxis dataKey="date"/>
                <YAxis/>
                <Tooltip/>
                <Line dataKey="revenue" stroke="#6366f1" strokeWidth={3}/>
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </div>
  );
}

/* CARD */
function Card({title,value}){
  return (
    <div style={{
      background:"#6366f1",
      color:"white",
      padding:"15px",
      borderRadius:"10px"
    }}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  )
}

/* STYLES */
const link = { display:"block", padding:"10px", color:"#555" };
const active = { ...link, background:"#6366f1", color:"white" };

const rainContainer = {
  position: "absolute",
  width: "100%",
  height: "100%",
  zIndex: 1
};

const rain = {
  position: "absolute",
  top: "-10px",
  width: "2px",
  height: "15px",
  background: "rgba(255,255,255,0.5)",
  animation: "rain linear infinite"
};

const logoutBtn = {
  display: "block",
  padding: "10px",
  margin: "20px 0 10px 0",
  textDecoration: "none",
  color: "white",
  background: "#ef4444",
  borderRadius: "8px",
  textAlign: "center",
  fontWeight: "bold",
  transition: "all 0.3s"
};