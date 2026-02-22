import axios from "axios";

const api = axios.create({
  baseURL: "/api/dashboard",
});

export const dashboardApi = {
  summary: (params: any) => api.get("/summary", { params }),
  revenueTrend: (params: any) => api.get("/revenue-trend", { params }),
  topItems: (params: any) => api.get("/top-items", { params }),
  distribution: (params: any) => api.get("/distribution", { params }),
  transactions: (params: any) => api.get("/transactions", { params }),
};
