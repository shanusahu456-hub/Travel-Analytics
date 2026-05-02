import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, Area, AreaChart
} from "recharts";

export default function AiPrediction() {
  const location = useLocation();
  const [data, setData] = useState({});
  const [filters, setFilters] = useState({
    days: 30,
    country: "All"
  });

  const fetchData = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/ai-predict?days=${filters.days}&country=${filters.country}`
    );
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (value) => {
    return `$${(value || 0).toLocaleString()}`;
  };

  // Combine actual and predicted data for chart
  const combinedData = [
    ...(data.actual_data || []).map(d => ({ ...d, type: "actual" })),
    ...(data.future_predictions || []).map(d => ({ ...d, type: "predicted" }))
  ];

  return (
    <div style={wrapper}>
      {/* BACKGROUND */}
      <div style={bgLayer}></div>

      {/* NEURAL NETWORK EFFECT */}
      <div className="neural-container">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="neural-node" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`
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
            <h2 style={{ color: "white" }}>🤖 AI-Powered Predictions & Recommendations</h2>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <select
                value={filters.days}
                onChange={e => setFilters({ ...filters, days: parseInt(e.target.value) })}
                style={selectInput}
              >
                <option value={7}>Next 7 Days</option>
                <option value={30}>Next 30 Days</option>
                <option value={90}>Next 90 Days</option>
                <option value={365}>Next 365 Days</option>
              </select>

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

              <button style={btn} onClick={fetchData}>🔮 Predict</button>
            </div>
          </div>

          {/* ANOMALY ALERTS */}
          {data.anomalies && data.anomalies.length > 0 && (
            <div style={anomalySection}>
              <h3 style={{ margin: "0 0 15px 0" }}>🚨 Anomaly Detection</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "10px" }}>
                {data.anomalies.map((anomaly, i) => (
                  <div key={i} style={{
                    ...anomalyCard,
                    borderLeft: anomaly.severity === "High" ? "4px solid #ef4444" : "4px solid #f59e0b"
                  }}>
                    <div style={{ fontSize: "24px", marginBottom: "5px" }}>{anomaly.icon}</div>
                    <strong>{anomaly.title}</strong>
                    <p style={{ margin: "5px 0 0 0", fontSize: "13px" }}>{anomaly.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACTUAL VS PREDICTED CHART */}
          <div style={chartBox}>
            <h3>📊 Actual vs Predicted - Visitors Forecast</h3>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={combinedData}>
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="#667eea" 
                  fill="#667eea" 
                  fillOpacity={0.3}
                  name="Visitors"
                />
                <Area 
                  type="monotone" 
                  dataKey="visitors_upper" 
                  stroke="#a5b4fc" 
                  fill="none" 
                  strokeDasharray="5 5"
                  name="Upper Bound"
                />
                <Area 
                  type="monotone" 
                  dataKey="visitors_lower" 
                  stroke="#a5b4fc" 
                  fill="none" 
                  strokeDasharray="5 5"
                  name="Lower Bound"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* SECOND ROW - PREDICTIONS */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* BOOKINGS PREDICTION */}
            <div style={chartBox}>
              <h3>📈 Bookings Forecast with Confidence Range</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data.future_predictions || []}>
                  <XAxis dataKey="date" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Legend />
                  <Line dataKey="bookings" stroke="#f5576c" strokeWidth={3} name="Predicted Bookings" />
                  <Line dataKey="bookings_upper" stroke="#fca5a5" strokeDasharray="5 5" name="Upper" />
                  <Line dataKey="bookings_lower" stroke="#fca5a5" strokeDasharray="5 5" name="Lower" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* REVENUE PREDICTION */}
            <div style={chartBox}>
              <h3>💰 Revenue Forecast</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={data.future_predictions || []}>
                  <XAxis dataKey="date" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#43e97b" fill="#43e97b" fillOpacity={0.6} name="Revenue" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI RECOMMENDATIONS */}
          <div style={recommendationSection}>
            <h3 style={{ margin: "0 0 15px 0" }}>🚀 AI-Powered Recommendations</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "15px" }}>
              {(data.recommendations || []).map((rec, i) => (
                <div key={i} style={recommendationCard}>
                  <div style={{ display: "flex", alignItems: "start", gap: "15px" }}>
                    <div style={{ fontSize: "32px" }}>{rec.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                        <h4 style={{ margin: "0 0 8px 0" }}>{rec.title}</h4>
                        <span style={rec.priority === "High" ? priorityHigh : priorityMedium}>
                          {rec.priority}
                        </span>
                      </div>
                      <p style={{ margin: "0 0 10px 0", fontSize: "14px", color: "#666" }}>
                        {rec.description}
                      </p>
                      <div style={impactBadge}>
                        💡 Expected Impact: <strong>{rec.impact}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* THIRD ROW - INSIGHTS */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* PEAK TRAVEL DATES */}
            <div style={chartBox}>
              <h3>🔥 Peak Travel Dates</h3>
              <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                {(data.peak_travel_dates || []).map((peak, i) => (
                  <div key={i} style={peakCard}>
                    <div>
                      <strong>{peak.date}</strong>
                    </div>
                    <div style={{ color: "#f5576c", fontWeight: "bold" }}>
                      {peak.visitors.toLocaleString()} visitors
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* HIGH DEMAND DESTINATIONS */}
            <div style={chartBox}>
              <h3>🌟 High Demand Destinations</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data.high_demand_destinations || []}>
                  <XAxis dataKey="destination" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Bar dataKey="predicted_bookings" fill="#667eea" name="Predicted Bookings" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* FOURTH ROW */}
          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            {/* BOOKING SURGE PERIODS */}
            <div style={chartBox}>
              <h3>⚡ Expected Booking Surge Periods</h3>
              <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                {(data.surge_periods || []).map((surge, i) => (
                  <div key={i} style={surgeCard}>
                    <div>
                      <strong>{surge.start_date}</strong> to <strong>{surge.end_date}</strong>
                      <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
                        Avg: {surge.avg_bookings} bookings/day
                      </div>
                    </div>
                    <span style={surge.surge_level === "High" ? surgeBadgeHigh : surgeBadgeMedium}>
                      {surge.surge_level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* TRENDING DESTINATIONS */}
            <div style={chartBox}>
              <h3>📈 Trending Destinations</h3>
              <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                {(data.trending_destinations || []).map((trend, i) => (
                  <div key={i} style={trendCard}>
                    <div>
                      <strong>{trend.destination}</strong>
                      <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
                        {trend.trend}
                      </div>
                    </div>
                    <div style={{ color: "#43e97b", fontWeight: "bold", fontSize: "18px" }}>
                      +{trend.growth}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PRICE OPTIMIZATION */}
          <div style={chartBox}>
            <h3>💡 Price Optimization Scenarios</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={table}>
                <thead>
                  <tr style={tableHeader}>
                    <th style={th}>Price Change</th>
                    <th style={th}>New Price</th>
                    <th style={th}>Estimated Bookings</th>
                    <th style={th}>Estimated Revenue</th>
                    <th style={th}>Recommendation</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.price_scenarios || []).map((scenario, i) => {
                    const isOptimal = i === 2; // Base price scenario
                    const maxRevenue = Math.max(...(data.price_scenarios || []).map(s => s.estimated_revenue));
                    const isBest = scenario.estimated_revenue === maxRevenue;
                    
                    return (
                      <tr key={i} style={i % 2 === 0 ? tableRow : tableRowAlt}>
                        <td style={td}>{scenario.price_change}</td>
                        <td style={td}>{formatCurrency(scenario.price)}</td>
                        <td style={td}>{scenario.estimated_bookings.toLocaleString()}</td>
                        <td style={td}>{formatCurrency(scenario.estimated_revenue)}</td>
                        <td style={td}>
                          {isBest && <span style={bestBadge}>⭐ Best Revenue</span>}
                          {isOptimal && !isBest && <span style={optimalBadge}>✓ Current</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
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
  backgroundImage: "url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1920')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  filter: "brightness(0.3)"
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
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
};

const anomalySection = {
  background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  color: "white",
  marginBottom: "20px"
};

const anomalyCard = {
  background: "rgba(255,255,255,0.95)",
  padding: "15px",
  borderRadius: "10px",
  color: "#1f2937"
};

const recommendationSection = {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  color: "white",
  marginTop: "20px"
};

const recommendationCard = {
  background: "rgba(255,255,255,0.95)",
  padding: "20px",
  borderRadius: "12px",
  color: "#1f2937",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const priorityHigh = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#fee2e2",
  color: "#991b1b",
  fontSize: "12px",
  fontWeight: "600"
};

const priorityMedium = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#fef3c7",
  color: "#92400e",
  fontSize: "12px",
  fontWeight: "600"
};

const impactBadge = {
  padding: "8px 12px",
  borderRadius: "8px",
  background: "#f0fdf4",
  color: "#166534",
  fontSize: "13px",
  display: "inline-block"
};

const peakCard = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  margin: "8px 0",
  background: "#fef3c7",
  borderRadius: "8px",
  fontSize: "14px"
};

const surgeCard = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px",
  margin: "8px 0",
  background: "#f3f4f6",
  borderRadius: "8px",
  fontSize: "14px"
};

const surgeBadgeHigh = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#fee2e2",
  color: "#991b1b",
  fontSize: "12px",
  fontWeight: "600"
};

const surgeBadgeMedium = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#fef3c7",
  color: "#92400e",
  fontSize: "12px",
  fontWeight: "600"
};

const trendCard = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  margin: "8px 0",
  background: "#f3f4f6",
  borderRadius: "8px",
  fontSize: "14px"
};

const selectInput = {
  padding: "8px 12px",
  borderRadius: "5px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const btn = {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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

const bestBadge = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#d1fae5",
  color: "#065f46",
  fontSize: "12px",
  fontWeight: "600"
};

const optimalBadge = {
  padding: "4px 12px",
  borderRadius: "12px",
  background: "#dbeafe",
  color: "#1e40af",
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
