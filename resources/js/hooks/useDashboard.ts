import { useEffect, useState } from "react";
import { dashboardApi } from "../services/dashboardApi.js";
import { useFilter } from "../context/FilterContext.js";

export const useDashboard = () => {
  const { filters } = useFilter();

  const [summary, setSummary] = useState<any>(null);
  const [trend, setTrend] = useState<any[]>([]);
  const [topItems, setTopItems] = useState<any[]>([]);
  const [distribution, setDistribution] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const [s, t, top, dist] = await Promise.all([
        dashboardApi.summary(filters),
        dashboardApi.revenueTrend(filters),
        dashboardApi.topItems(filters),
        dashboardApi.distribution(filters),
      ]);

      setSummary(s.data);
      setTrend(t.data);
      setTopItems(top.data);
      setDistribution(dist.data);
    };

    load();
  }, [filters]);

  return { summary, trend, topItems, distribution };
};
