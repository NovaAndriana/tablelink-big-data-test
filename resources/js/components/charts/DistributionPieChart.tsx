import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

type DistributionItem = {
  type: string;
  total: number;
};

type Props = {
  data: DistributionItem[];
};

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function DistributionPieChart({ data }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border h-[300px] flex items-center justify-center text-gray-400">
        No distribution data available
      </div>
    );
  }

  const chartData = data.map((item, index) => ({
    ...item,
    fill: COLORS[index % COLORS.length] ?? "#2563eb",
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4">Distribution</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="total"
            nameKey="type"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={3}
            label={({ percent }) =>
              `${((percent ?? 0) * 100).toFixed(0)}%`
            }
          />

          <Tooltip
            formatter={(value) => {
              const numericValue = Number(value ?? 0);
              return [numericValue.toLocaleString(), "Total"];
            }}
          />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
