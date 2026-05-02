import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

export default function Revenue() {
  const location = useLocation();
  const [data, setData] = useState({});
  const [mode, setMode] = useState("history");
  const [filters, setFilters] = useState({
    start: "2022-01-01",
    end: new Date().toISOString().split("T")[0],
    country: "All"
  });

  const fetchData = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/revenue?start=${filters.start}&end=${filters.end}&country=${filters.country}&mode=${mode}`
    );
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (value) => {
    return `$${(value || 0).toLocaleString()}`;
  };

  const customerData = [
    { name: "New Customers", value: data.new_customer_revenue || 0, color: "#667eea" },
    { name: "Returning", value: data.returning_customer_revenue || 0, color: "#f5576c" }
  ];

  return (
    <div style={wrapper}>
      {/* BACKGROUND */}
      <div style={bgLayer}></div>

      {/* GOLDEN COINS EFFECT */}
      <div className="coins-container">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="coin" style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${3 + Math.random() * 4}s`,
            animationDelay: `${Math.random() * 3}s`
          }}>💰</div>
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
            <h2 style={{ color: "white" }}>💰 Revenue Analytics & AI Forecast</h2>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              {/* MODE TOGGLE */}
              <select
                value={mode}
                onChange={e => setMode(e.target.value)}
                style={selectInput}
              >
                <option value="history">📊 Historical Data</option>
                <option value="forecast">🤖 AI Forecast</option>
              </select>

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

          {/* TOP METRICS */}
          <div style={grid}>
            <MetricCard
              title="Total Revenue"
              value={formatCurrency(data.total_revenue)}
              icon="💵"
              color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
            <MetricCard
              title="Revenue Growth"
              value={`${data.revenue_growth || 0}%`}
              icon="📈"
              color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
              subtitle={mode === "history" ? "vs Previous Period" : "Predicted"}
            />
            <MetricCard
              title="Average Order Value"
              value={formatCurrency(data.aov)}
              icon="🛒"
              color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            />
            <MetricCard
              title="Revenue per User"
              value={formatCurrency(data.rpu)}
              icon="👤"
              color="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
            />
          </div>

          {/* REVENUE TREND CHART */}
          <div style={chartBox}>
            <h3>{mode === "history" ? "📊 Revenue Over Time" : "🤖 AI Revenue Forecast"}</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.revenue_trend || []}>
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Line dataKey="revenue" stroke="#667eea" strokeWidth={3} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* SECOND ROW - CHARTS */}
          {mode === "history" && (
            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
              {/* TOP DESTINATIONS */}
              <div style={chartBox}>
                <h3>🏆 Top Earning Destinations</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={data.top_destinations || []}>
                    <XAxis dataKey="country" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#f5576c" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* AVG BOOKING VALUE TREND */}
              <div style={chartBox}>
                <h3>📊 Average Booking Value Trend</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={data.avg_booking_trend || []}>
                    <XAxis dataKey="date" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip />
                    <Line dataKey="booking_value" stroke="#43e97b" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* THIRD ROW */}
          {mode === "history" && (
            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
              {/* HIGHEST VALUE BOOKINGS */}
              <div style={chartBox}>
                <h3>💎 Highest Value Bookings</h3>
                <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                  {(data.highest_bookings || []).map((booking, i) => (
                    <div key={i} style={bookingCard}>
                      <div>
                        <strong>{booking.country}</strong> - {booking.date}
                      </div>
                      <div style={{ color: "#667eea", fontWeight: "bold" }}>
                        {formatCurrency(booking.revenue)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NEW VS RETURNING */}
              <div style={chartBox}>
                <h3>👥 New vs Returning Customer Revenue</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={customerData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {customerData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, color, subtitle }) {
  return (
    <div style={{
      ...card,
      background: color
    }}>
      <div style={{ fontSize: "30px", marginBottom: "10px" }}>{icon}</div>
      <p style={{ margin: 0, fontSize: "13px", opacity: 0.9 }}>{title}</p>
      <h2 style={{ margin: "10px 0 0 0", fontSize: "26px" }}>{value}</h2>
      {subtitle && <p style={{ margin: "5px 0 0 0", fontSize: "11px", opacity: 0.8 }}>{subtitle}</p>}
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
  backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920')",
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
  gridTemplateColumns: "repeat(4, 1fr)",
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
  background: "#fbbf24",
  color: "#1f2937",
  border: "none",
  padding: "8px 20px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "14px",
  transition: "all 0.3s"
};

const bookingCard = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  margin: "8px 0",
  background: "#f3f4f6",
  borderRadius: "8px",
  fontSize: "14px"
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