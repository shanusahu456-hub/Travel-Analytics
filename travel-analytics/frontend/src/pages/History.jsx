import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

export default function History() {
  const location = useLocation();
  const [data, setData] = useState({});
  const [filters, setFilters] = useState({
    start: "2022-01-01",
    end: new Date().toISOString().split("T")[0],
    country: "All",
    view: "daily"
  });

  const fetchData = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/history?start=${filters.start}&end=${filters.end}&country=${filters.country}&view=${filters.view}`
    );
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (value) => {
    return `$${(value || 0).toLocaleString()}`;
  };

  return (
    <div style={wrapper}>
      {/* BACKGROUND */}
      <div style={bgLayer}></div>

      {/* STARS EFFECT */}
      <div className="stars-container">
        {[...Array(60)].map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}>⭐</div>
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
            <h2 style={{ color: "white" }}>📊 Historical Analytics & Insights</h2>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <select
                value={filters.view}
                onChange={e => setFilters({ ...filters, view: e.target.value })}
                style={selectInput}
              >
                <option value="daily">📅 Daily</option>
                <option value="weekly">📆 Weekly</option>
                <option value="monthly">📊 Monthly</option>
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

          {/* AI INSIGHTS SECTION */}
          <div style={insightsBox}>
            <h3 style={{ margin: "0 0 15px 0" }}>🤖 AI-Generated Insights</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "10px" }}>
              {(data.insights || []).map((insight, i) => (
                <div key={i} style={insightCard}>
                  {insight}
                </div>
              ))}
            </div>
          </div>

          {/* COMPARISON CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", marginTop: "20px" }}>
            <ComparisonCard
              title="This Month vs Last Month"
              current={formatCurrency(data.this_month_revenue)}
              previous={formatCurrency(data.last_month_revenue)}
              growth={data.month_growth}
            />
            <ComparisonCard
              title="This Year vs Last Year"
              current={formatCurrency(data.this_year_revenue)}
              previous={formatCurrency(data.last_year_revenue)}
              growth={data.year_growth}
            />
          </div>

          {/* MAIN METRICS CHART */}
          <div style={chartBox}>
            <h3>📈 Historical Metrics Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.period_data || []}>
                <XAxis dataKey="period" stroke="#666" />
                <YAxis yAxisId="left" stroke="#666" />
                <YAxis yAxisId="right" orientation="right" stroke="#666" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" dataKey="visitors" stroke="#667eea" strokeWidth={2} name="Visitors" />
                <Line yAxisId="left" dataKey="bookings" stroke="#f5576c" strokeWidth={2} name="Bookings" />
                <Line yAxisId="right" dataKey="conversion_rate" stroke="#43e97b" strokeWidth={2} name="Conversion %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* SECOND ROW - TRENDS */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* USER TRENDS */}
            <div style={chartBox}>
              <h3>👥 Returning vs New Users Over Time</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={data.user_trend || []}>
                  <XAxis dataKey="date" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="new_users" stackId="1" stroke="#667eea" fill="#667eea" name="New Users" />
                  <Area type="monotone" dataKey="returning_users" stackId="1" stroke="#f5576c" fill="#f5576c" name="Returning Users" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* TRAFFIC GROWTH */}
            <div style={chartBox}>
              <h3>📊 Traffic Growth Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data.traffic_growth || []}>
                  <XAxis dataKey="period" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Bar dataKey="growth" fill="#43e97b" name="Growth %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* THIRD ROW */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* ENGAGEMENT TREND */}
            <div style={chartBox}>
              <h3>💡 Engagement Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data.engagement_trend || []}>
                  <XAxis dataKey="period" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Line dataKey="engagement_score" stroke="#fbbf24" strokeWidth={3} name="Engagement Score" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* REVENUE TREND */}
            <div style={chartBox}>
              <h3>💰 Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={data.period_data || []}>
                  <XAxis dataKey="period" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#667eea" fill="#667eea" fillOpacity={0.6} name="Revenue" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* BOOKING DETAILS TABLE */}
          <div style={chartBox}>
            <h3>📋 Recent Booking Details</h3>
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              <table style={table}>
                <thead>
                  <tr style={tableHeader}>
                    <th style={th}>Date</th>
                    <th style={th}>Destination</th>
                    <th style={th}>Package Type</th>
                    <th style={th}>Price</th>
                    <th style={th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.booking_details || []).map((booking, i) => (
                    <tr key={i} style={i % 2 === 0 ? tableRow : tableRowAlt}>
                      <td style={td}>{booking.date}</td>
                      <td style={td}>{booking.destination}</td>
                      <td style={td}>{booking.package}</td>
                      <td style={td}>{formatCurrency(booking.price)}</td>
                      <td style={td}>
                        <span style={booking.status === "Completed" ? statusCompleted : statusCancelled}>
                          {booking.status}
                        </span>
                      </td>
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

function ComparisonCard({ title, current, previous, growth }) {
  const isPositive = growth >= 0;
  return (
    <div style={comparisonBox}>
      <h3 style={{ margin: "0 0 15px 0", fontSize: "16px" }}>{title}</h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ margin: "5px 0", fontSize: "12px", color: "#666" }}>Current</p>
          <h2 style={{ margin: 0, color: "#667eea" }}>{current}</h2>
        </div>
        <div style={{ fontSize: "30px" }}>→</div>
        <div>
          <p style={{ margin: "5px 0", fontSize: "12px", color: "#666" }}>Previous</p>
          <h2 style={{ margin: 0, color: "#999" }}>{previous}</h2>
        </div>
        <div style={{
          padding: "10px 15px",
          borderRadius: "10px",
          background: isPositive ? "#d1fae5" : "#fee2e2",
          color: isPositive ? "#065f46" : "#991b1b",
          fontWeight: "bold"
        }}>
          {isPositive ? "↑" : "↓"} {Math.abs(growth)}%
        </div>
      </div>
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
  backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  filter: "brightness(0.4)"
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

const chartBox = {
  flex: 1,
  background: "rgba(255,255,255,0.95)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  marginTop: "20px"
};

const insightsBox = {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  color: "white"
};

const insightCard = {
  background: "rgba(255,255,255,0.2)",
  padding: "12px 15px",
  borderRadius: "8px",
  fontSize: "14px",
  backdropFilter: "blur(10px)"
};

const comparisonBox = {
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

const statusCompleted = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#d1fae5",
  color: "#065f46",
  fontSize: "12px",
  fontWeight: "600"
};

const statusCancelled = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#fee2e2",
  color: "#991b1b",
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