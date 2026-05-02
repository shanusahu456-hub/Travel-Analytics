import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ReferenceLine
} from "recharts";

export default function Forecast() {
  const location = useLocation();
  const [data, setData] = useState({});
  const [filters, setFilters] = useState({
    days: 30,
    country: "All"
  });
  const [simulation, setSimulation] = useState({
    trafficIncrease: 0,
    priceIncrease: 0
  });

  const fetchData = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/forecast-enhanced?days=${filters.days}&country=${filters.country}&traffic_sim=${simulation.trafficIncrease}&price_sim=${simulation.priceIncrease}`
    );
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatCurrency = (value) => {
    return `$${(value || 0).toLocaleString()}`;
  };

  const getChangeColor = (value) => {
    return value >= 0 ? "#10b981" : "#ef4444";
  };

  const getChangeIcon = (value) => {
    return value >= 0 ? "↑" : "↓";
  };

  // Combine historical and forecast data
  const combinedData = [
    ...(data.historical_data || []).map(d => ({ ...d, type: "historical" })),
    ...(data.forecast_data || []).map(d => ({ ...d, type: "forecast" }))
  ];

  return (
    <div style={wrapper}>
      {/* BACKGROUND */}
      <div style={bgLayer}></div>

      {/* AURORA EFFECT */}
      <div className="aurora-container">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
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
            <h2 style={{ color: "white", margin: 0 }}>🔮 AI Forecast & Predictions</h2>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <select
                value={filters.days}
                onChange={e => setFilters({ ...filters, days: parseInt(e.target.value) })}
                style={selectInput}
              >
                <option value={7}>Next 7 Days</option>
                <option value={30}>Next 30 Days</option>
                <option value={90}>Next 3 Months</option>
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

              <button style={btn} onClick={fetchData}>🔮 Forecast</button>
            </div>
          </div>

          {/* PREDICTED KPI CARDS */}
          <div style={grid}>
            <ForecastCard
              title="Forecasted Visitors"
              current={data.current_visitors}
              predicted={data.forecasted_visitors}
              change={data.visitors_change}
              icon="👥"
              color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            />
            <ForecastCard
              title="Forecasted Bookings"
              current={data.current_bookings}
              predicted={data.forecasted_bookings}
              change={data.bookings_change}
              icon="📅"
              color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            />
            <ForecastCard
              title="Forecasted Revenue"
              current={formatCurrency(data.current_revenue)}
              predicted={formatCurrency(data.forecasted_revenue)}
              change={data.revenue_change}
              icon="💰"
              color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            />
            <ForecastCard
              title="Predicted Conversion"
              current={`${data.current_conversion || 0}%`}
              predicted={`${data.predicted_conversion || 0}%`}
              change={data.conversion_change}
              icon="📈"
              color="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
            />
            <ForecastCard
              title="Predicted AOV"
              current={formatCurrency(data.current_aov)}
              predicted={formatCurrency(data.predicted_aov)}
              change={data.aov_change}
              icon="💳"
              color="linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
            />
          </div>

          {/* AI INSIGHTS */}
          <div style={insightsBox}>
            <h3 style={{ margin: "0 0 15px 0" }}>🤖 AI-Generated Forecast Insights</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "10px" }}>
              {(data.insights || []).map((insight, i) => (
                <div key={i} style={insightCard}>
                  {insight}
                </div>
              ))}
            </div>
          </div>

          {/* MAIN FORECAST CHART */}
          <div style={chartBox}>
            <h3>📊 Historical vs Predicted Data</h3>
            <p style={{ fontSize: "12px", color: "#666", marginTop: "-10px" }}>
              Solid line = Historical data | Dotted line = AI Predictions | Red line = Data transition point
            </p>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={combinedData}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <ReferenceLine x={data.today_date} stroke="#ef4444" strokeDasharray="3 3" label="Historical Data Ends →" />
                <Area 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="#667eea" 
                  strokeWidth={2}
                  fill="url(#colorVisitors)"
                  strokeDasharray={(entry) => entry?.type === "forecast" ? "5 5" : "0"}
                  name="Visitors"
                />
                <Area 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#f5576c" 
                  strokeWidth={2}
                  fill="none"
                  strokeDasharray={(entry) => entry?.type === "forecast" ? "5 5" : "0"}
                  name="Bookings"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* DEMAND CALENDAR */}
          <div style={chartBox}>
            <h3>📅 Demand Calendar - High & Low Periods</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px" }}>
              {(data.demand_periods || []).map((period, i) => (
                <div key={i} style={{
                  ...demandCard,
                  background: period.level === "High" ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)" : 
                              period.level === "Medium" ? "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" :
                              "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                }}>
                  <div style={{ fontSize: "20px", marginBottom: "5px" }}>
                    {period.level === "High" ? "🔥" : period.level === "Medium" ? "⚡" : "🌊"}
                  </div>
                  <strong>{period.period}</strong>
                  <p style={{ margin: "5px 0 0 0", fontSize: "12px" }}>{period.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SIMULATION PANEL */}
          <div style={simulationBox}>
            <h3 style={{ margin: "0 0 15px 0" }}>🎮 What-If Simulation</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "10px", fontWeight: "bold" }}>
                  Traffic Increase/Decrease (%)
                </label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={simulation.trafficIncrease}
                  onChange={e => setSimulation({ ...simulation, trafficIncrease: parseInt(e.target.value) })}
                  style={slider}
                />
                <div style={{ textAlign: "center", marginTop: "5px", fontSize: "18px", fontWeight: "bold" }}>
                  {simulation.trafficIncrease > 0 ? "+" : ""}{simulation.trafficIncrease}%
                </div>
                <div style={{ marginTop: "10px", padding: "10px", background: "rgba(255,255,255,0.2)", borderRadius: "8px" }}>
                  <strong>Impact on Revenue:</strong> {formatCurrency(data.sim_traffic_revenue || 0)}
                </div>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "10px", fontWeight: "bold" }}>
                  Price Increase/Decrease (%)
                </label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={simulation.priceIncrease}
                  onChange={e => setSimulation({ ...simulation, priceIncrease: parseInt(e.target.value) })}
                  style={slider}
                />
                <div style={{ textAlign: "center", marginTop: "5px", fontSize: "18px", fontWeight: "bold" }}>
                  {simulation.priceIncrease > 0 ? "+" : ""}{simulation.priceIncrease}%
                </div>
                <div style={{ marginTop: "10px", padding: "10px", background: "rgba(255,255,255,0.2)", borderRadius: "8px" }}>
                  <strong>Impact on Bookings:</strong> {(data.sim_price_bookings || 0).toLocaleString()}
                </div>
              </div>
            </div>
            <button style={{ ...btn, width: "100%", marginTop: "15px" }} onClick={fetchData}>
              🔄 Run Simulation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ForecastCard({ title, current, predicted, change, icon, color }) {
  const changeColor = change >= 0 ? "#10b981" : "#ef4444";
  const changeIcon = change >= 0 ? "↑" : "↓";

  return (
    <div style={{
      ...kpiCard,
      background: color
    }}>
      <div style={{ fontSize: "28px", marginBottom: "8px" }}>{icon}</div>
      <p style={{ margin: 0, fontSize: "12px", opacity: 0.9 }}>{title}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
        <div>
          <div style={{ fontSize: "11px", opacity: 0.8 }}>Current</div>
          <div style={{ fontSize: "16px", fontWeight: "bold" }}>{current || 0}</div>
        </div>
        <div style={{ fontSize: "24px" }}>→</div>
        <div>
          <div style={{ fontSize: "11px", opacity: 0.8 }}>Predicted</div>
          <div style={{ fontSize: "16px", fontWeight: "bold" }}>{predicted || 0}</div>
        </div>
      </div>
      <div style={{ 
        marginTop: "10px", 
        padding: "5px 10px", 
        background: "rgba(255,255,255,0.3)", 
        borderRadius: "8px",
        textAlign: "center",
        fontSize: "14px",
        fontWeight: "bold"
      }}>
        {changeIcon} {Math.abs(change || 0)}%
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
  backgroundImage: "url('https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920')",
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
  background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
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
  background: "rgba(255,255,255,0.95)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  marginTop: "20px"
};

const demandCard = {
  padding: "15px",
  borderRadius: "12px",
  color: "white",
  textAlign: "center",
  boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
};

const simulationBox = {
  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
  color: "white",
  marginTop: "20px"
};

const slider = {
  width: "100%",
  height: "8px",
  borderRadius: "5px",
  outline: "none",
  background: "rgba(255,255,255,0.3)"
};

const selectInput = {
  padding: "8px 12px",
  borderRadius: "5px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const btn = {
  background: "#8b5cf6",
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
