import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

export default function Dashboard() {
  const location = useLocation();
  const [data, setData] = useState({});
  const [showNotifications, setShowNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    start: "2022-01-01",
    end: new Date().toISOString().split("T")[0],
    country: "All"
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        `http://127.0.0.1:5000/dashboard?start=${filters.start}&end=${filters.end}&country=${filters.country}`
      );
      setData(res.data);
    } catch (err) {
      setError("Failed to load dashboard data. Please check if the backend is running.");
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const exportToCSV = () => {
    const csvData = [
      ['Metric', 'Value'],
      ['Total Visitors', data.total_visitors],
      ['Total Bookings', data.total_bookings],
      ['Total Revenue', data.total_revenue],
      ['Conversion Rate', data.conversion_rate + '%'],
      ['Active Users Today', data.active_users_today]
    ];
    
    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travelsense-dashboard-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const formatCurrency = (value) => {
    return `$${(value || 0).toLocaleString()}`;
  };

  const COLORS = ['#667eea', '#f5576c', '#43e97b', '#fbbf24'];

  return (
    <div style={wrapper}>
      {/* BACKGROUND */}
      <div style={bgLayer}></div>

      {/* FLOATING PARTICLES EFFECT */}
      <div className="particles-container">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`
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
          {/* ERROR MESSAGE */}
          {error && (
            <div style={errorBox}>
              <strong>⚠️ Error:</strong> {error}
            </div>
          )}

          {/* LOADING STATE */}
          {loading && (
            <div style={loadingBox}>
              <div style={spinner}></div>
              <p>Loading dashboard data...</p>
            </div>
          )}

          {/* TOP BAR */}
          <div style={topbar}>
            <h2 style={{ color: "white", margin: 0 }}>📊 Dashboard Overview</h2>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <button 
                style={iconBtn} 
                onClick={() => setShowNotifications(!showNotifications)}
                title="Notifications"
              >
                🔔 {data.insights?.length || 0}
              </button>

              <button 
                style={iconBtn} 
                onClick={exportToCSV}
                title="Export to CSV"
              >
                📥 Export
              </button>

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

          {/* KPI CARDS */}
          <div style={grid}>
            <KPICard
              title="Total Visitors"
              value={(data.total_visitors || 0).toLocaleString()}
              icon="👥"
              color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
            <KPICard
              title="Total Bookings"
              value={(data.total_bookings || 0).toLocaleString()}
              icon="📅"
              color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            />
            <KPICard
              title="Total Revenue"
              value={formatCurrency(data.total_revenue)}
              icon="💰"
              color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            />
            <KPICard
              title="Conversion Rate"
              value={`${data.conversion_rate || 0}%`}
              icon="📈"
              color="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
            />
            <KPICard
              title="Active Users Today"
              value={(data.active_users_today || 0).toLocaleString()}
              icon="🔥"
              color="linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
            />
          </div>

          {/* FLOATING NOTIFICATIONS */}
          {showNotifications && data.insights && data.insights.length > 0 && (
            <div style={notificationPanel}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                <h3 style={{ margin: 0 }}>🔔 Live Alerts</h3>
                <button style={closeBtn} onClick={() => setShowNotifications(false)}>✕</button>
              </div>
              {data.insights.slice(0, 3).map((insight, i) => (
                <div key={i} style={notificationItem}>
                  <div style={{ fontSize: "20px", marginRight: "10px" }}>
                    {insight.includes('increased') || insight.includes('grow') ? '📈' : 
                     insight.includes('dropped') || insight.includes('decline') ? '📉' : '💡'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "13px", fontWeight: "600" }}>{insight}</div>
                    <div style={{ fontSize: "11px", color: "#666", marginTop: "3px" }}>
                      {new Date().toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* AI INSIGHTS */}
          <div style={insightsBox}>
            <h3 style={{ margin: "0 0 15px 0" }}>💡 AI Insights</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "10px" }}>
              {(data.insights || []).map((insight, i) => (
                <div key={i} style={insightCard}>
                  {insight}
                </div>
              ))}
            </div>
          </div>

          {/* MAIN CHART */}
          <div style={chartBox}>
            <h3>📊 Visitors / Bookings / Revenue Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.trend || []}>
                <XAxis dataKey="date" stroke="#666" />
                <YAxis yAxisId="left" stroke="#666" />
                <YAxis yAxisId="right" orientation="right" stroke="#666" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" dataKey="visitors" stroke="#667eea" strokeWidth={2} name="Visitors" />
                <Line yAxisId="left" dataKey="bookings" stroke="#f5576c" strokeWidth={2} name="Bookings" />
                <Line yAxisId="right" dataKey="revenue" stroke="#43e97b" strokeWidth={2} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* SECOND ROW */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* TOP DESTINATIONS */}
            <div style={chartBox}>
              <h3>🏆 Top Destinations</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data.top_destinations || []}>
                  <XAxis dataKey="destination" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#667eea" name="Bookings" />
                  <Bar dataKey="revenue" fill="#43e97b" name="Revenue" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* TRAFFIC SOURCES */}
            <div style={chartBox}>
              <h3>📊 Traffic Sources</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={data.traffic_sources || []}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {(data.traffic_sources || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* PAYMENT METHODS */}
            <div style={chartBox}>
              <h3>💳 Payment Methods</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={data.payment_methods || []}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {(data.payment_methods || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div style={chartBox}>
            <h3>📋 Recent Bookings</h3>
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              <table style={table}>
                <thead>
                  <tr style={tableHeader}>
                    <th style={th}>User</th>
                    <th style={th}>Destination</th>
                    <th style={th}>Amount</th>
                    <th style={th}>Status</th>
                    <th style={th}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.recent_bookings || []).map((booking, i) => (
                    <tr key={i} style={i % 2 === 0 ? tableRow : tableRowAlt}>
                      <td style={td}>{booking.user}</td>
                      <td style={td}>{booking.destination}</td>
                      <td style={td}>{formatCurrency(booking.amount)}</td>
                      <td style={td}>
                        <span style={booking.status === "Confirmed" ? statusConfirmed : statusPending}>
                          {booking.status}
                        </span>
                      </td>
                      <td style={td}>{booking.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, icon, color }) {
  return (
    <div style={{
      ...kpiCard,
      background: color
    }}>
      <div style={{ fontSize: "32px", marginBottom: "10px" }}>{icon}</div>
      <p style={{ margin: 0, fontSize: "13px", opacity: 0.9 }}>{title}</p>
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
  backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  filter: "brightness(0.5)"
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

const kpiCard = {
  padding: "20px",
  borderRadius: "15px",
  color: "white",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  textAlign: "center"
};

const insightsBox = {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  color: "white",
  marginTop: "20px"
};

const insightCard = {
  background: "rgba(255,255,255,0.2)",
  padding: "12px 15px",
  borderRadius: "8px",
  fontSize: "14px",
  backdropFilter: "blur(10px)"
};

const chartBox = {
  flex: 1,
  background: "rgba(255,255,255,0.95)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  marginTop: "20px"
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
  background: "#667eea",
  color: "white",
  border: "none",
  padding: "8px 20px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "14px",
  transition: "all 0.3s"
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px"
};

const tableHeader = {
  background: "#f3f4f6",
  borderBottom: "2px solid #e5e7eb"
};

const th = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "600",
  color: "#374151"
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #e5e7eb"
};

const tableRow = {
  background: "white"
};

const tableRowAlt = {
  background: "#f9fafb"
};

const statusConfirmed = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#d1fae5",
  color: "#065f46",
  fontSize: "12px",
  fontWeight: "600"
};

const statusPending = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#fef3c7",
  color: "#92400e",
  fontSize: "12px",
  fontWeight: "600"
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

const iconBtn = {
  background: "rgba(255,255,255,0.2)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.3)",
  padding: "8px 15px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
  transition: "all 0.3s",
  backdropFilter: "blur(10px)"
};

const notificationPanel = {
  position: "fixed",
  top: "80px",
  right: "20px",
  width: "350px",
  background: "white",
  borderRadius: "15px",
  boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
  padding: "20px",
  zIndex: 1000,
  animation: "slideIn 0.3s ease-out"
};

const notificationItem = {
  display: "flex",
  alignItems: "start",
  padding: "12px",
  background: "#f9fafb",
  borderRadius: "10px",
  marginBottom: "10px",
  borderLeft: "4px solid #667eea",
  transition: "all 0.2s"
};

const closeBtn = {
  background: "transparent",
  border: "none",
  fontSize: "20px",
  cursor: "pointer",
  color: "#666",
  padding: "5px 10px",
  borderRadius: "5px",
  transition: "all 0.2s"
};

const errorBox = {
  background: "#fee2e2",
  border: "2px solid #ef4444",
  borderRadius: "10px",
  padding: "15px",
  marginBottom: "20px",
  color: "#991b1b"
};

const loadingBox = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "50px",
  color: "white"
};

const spinner = {
  width: "50px",
  height: "50px",
  border: "5px solid rgba(255,255,255,0.3)",
  borderTop: "5px solid white",
  borderRadius: "50%",
  animation: "spin 1s linear infinite"
};
