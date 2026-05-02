import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line
} from "recharts";

export default function Traffic() {
  const location = useLocation();
  const [data, setData] = useState({});
  const [filters, setFilters] = useState({
    start: "2022-01-01",
    end: new Date().toISOString().split("T")[0],
    country: "All"
  });

  const fetchData = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/traffic?start=${filters.start}&end=${filters.end}&country=${filters.country}`
    );
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div style={wrapper}>
      {/* TRAVEL BACKGROUND */}
      <div style={bgLayer}></div>

      {/* FIRE EFFECT */}
      <div className="fire-container">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="fire-particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }} />
        ))}
      </div>

      {/* MAIN */}
      <div style={main}>
        {/* SIDEBAR */}
        <div style={sidebar}>
          <h2 style={{ color: "#6366f1" }}>🌍 TravelSense AI</h2>

          <Link to="/dashboard" style={location.pathname === "/dashboard" ? active : link}>
            Dashboard
          </Link>

          <Link to="/forecast" style={location.pathname === "/forecast" ? active : link}>
            Forecast
          </Link>

          <Link to="/traffic" style={location.pathname === "/traffic" ? active : link}>
            Traffic
          </Link>

          <Link to="/revenue" style={location.pathname === "/revenue" ? active : link}>
            Revenue
          </Link>

          <Link to="/history" style={location.pathname === "/history" ? active : link}>
            History
          </Link>

          <Link to="/ai" style={location.pathname === "/ai" ? active : link}>
            AI Prediction
          </Link>

          <Link to="/" style={logoutBtn}>
            🚪 Logout
          </Link>
        </div>

        {/* CONTENT */}
        <div style={content}>
          {/* TOP BAR */}
          <div style={topbar}>
            <h2 style={{ color: "white" }}>🔥 Core Traffic Metrics</h2>

            <div style={{ display: "flex", gap: "10px" }}>
              <input
                type="date"
                value={filters.start}
                onChange={e => setFilters({ ...filters, start: e.target.value })}
                style={dateInput}
              />

              <input
                type="date"
                value={filters.end}
                onChange={e => setFilters({ ...filters, end: e.target.value })}
                style={dateInput}
              />

              <select
                value={filters.country}
                onChange={e => setFilters({ ...filters, country: e.target.value })}
                style={selectInput}
              >
                <option>All</option>
                <option>India</option>
                <option>USA</option>
                <option>Dubai</option>
                <option>Bali</option>
                <option>Thailand</option>
                <option>Singapore</option>
                <option>Malaysia</option>
                <option>Japan</option>
                <option>South Korea</option>
                <option>Australia</option>
                <option>New Zealand</option>
                <option>France</option>
                <option>Italy</option>
                <option>Spain</option>
                <option>Greece</option>
                <option>Turkey</option>
                <option>Egypt</option>
                <option>Morocco</option>
                <option>South Africa</option>
                <option>Kenya</option>
                <option>Brazil</option>
                <option>Argentina</option>
                <option>Mexico</option>
                <option>Canada</option>
                <option>United Kingdom</option>
              </select>

              <button style={btn} onClick={fetchData}>Apply</button>
            </div>
          </div>

          {/* METRICS GRID */}
          <div style={grid}>
            <MetricCard
              title="Total Visitors"
              value={data.total_visitors?.toLocaleString() || 0}
              icon="👥"
              color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
            <MetricCard
              title="Unique Visitors"
              value={data.unique_visitors?.toLocaleString() || 0}
              icon="👤"
              color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            />
            <MetricCard
              title="Page Views"
              value={data.page_views?.toLocaleString() || 0}
              icon="📄"
              color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            />
            <MetricCard
              title="Bounce Rate"
              value={`${data.bounce_rate || 0}%`}
              icon="⚡"
              color="linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
            />
            <MetricCard
              title="Avg Session Duration"
              value={formatDuration(data.avg_session_duration || 0)}
              icon="⏱️"
              color="linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
            />
          </div>

          {/* CHARTS SECTION */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* TRAFFIC TREND */}
            <div style={chartBox}>
              <h3>Traffic Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.trend || []}>
                  <XAxis dataKey="date" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Line dataKey="visitors" stroke="#667eea" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* VISITORS BY COUNTRY */}
            <div style={chartBox}>
              <h3>Visitors by Country</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.visitors_by_country || []}>
                  <XAxis dataKey="country" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Bar dataKey="visitors" fill="#f5576c" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, color }) {
  return (
    <div style={{
      ...card,
      background: color
    }}>
      <div style={{ fontSize: "30px", marginBottom: "10px" }}>{icon}</div>
      <p style={{ margin: 0, fontSize: "14px", opacity: 0.9 }}>{title}</p>
      <h2 style={{ margin: "10px 0 0 0", fontSize: "28px" }}>{value}</h2>
    </div>
  );
}

/* STYLES */
const wrapper = {
  position: "relative",
  height: "100vh",
  overflow: "hidden"
};

const bgLayer = {
  position: "absolute",
  width: "100%",
  height: "100%",
  backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  filter: "brightness(0.6)"
};

const main = {
  display: "flex",
  height: "100%",
  position: "relative",
  zIndex: 2
};

const sidebar = {
  width: "230px",
  background: "rgba(255,255,255,0.95)",
  padding: "20px",
  boxShadow: "2px 0 10px rgba(0,0,0,0.1)"
};

const content = {
  flex: 1,
  padding: "20px",
  overflowY: "auto"
};

const topbar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px"
};

const link = {
  display: "block",
  padding: "10px",
  margin: "10px 0",
  textDecoration: "none",
  color: "#555",
  borderRadius: "8px",
  transition: "all 0.3s"
};

const active = {
  ...link,
  background: "#6366f1",
  color: "white"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(5, 1fr)",
  gap: "15px"
};

const card = {
  padding: "20px",
  borderRadius: "15px",
  color: "white",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  textAlign: "center"
};

const chartBox = {
  flex: 1,
  background: "rgba(255,255,255,0.95)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
};

const dateInput = {
  padding: "8px 12px",
  borderRadius: "5px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const selectInput = {
  padding: "8px 12px",
  borderRadius: "5px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const btn = {
  background: "#ff6b6b",
  color: "white",
  border: "none",
  padding: "8px 20px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "14px",
  transition: "all 0.3s"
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