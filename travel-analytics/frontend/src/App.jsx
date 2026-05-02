import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Forecast from "./pages/Forecast";
import Traffic from "./pages/Traffic";
import Revenue from "./pages/Revenue";
import History from "./pages/History";
import AiPrediction from "./pages/Aipredection";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/forecast" element={<Forecast />} />
        <Route path="/traffic" element={<Traffic />} />
        <Route path="/revenue" element={<Revenue />} />
        <Route path="/history" element={<History />} />
        <Route path="/ai" element={<AiPrediction />} />
      </Routes>
    </BrowserRouter>
  );
}