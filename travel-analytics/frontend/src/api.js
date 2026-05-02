import axios from "axios";

const API = "http://127.0.0.1:5000";

export const login = (data) => axios.post(`${API}/login`, data);
export const getDashboard = () => axios.get(`${API}/dashboard`);
export const getTrend = () => axios.get(`${API}/trend`);
export const getForecast = () => axios.get(`${API}/forecast`);
export const getTraffic = () => axios.get(`${API}/traffic`);
export const getHistory = (start, end) =>
  axios.get(`${API}/history?start=${start}&end=${end}`);