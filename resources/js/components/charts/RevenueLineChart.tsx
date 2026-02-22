import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

type RevenueData = {
  period: string;
  revenue: number;
};

type Props = {
  data: RevenueData[];
};

export default function RevenueLineChart({ data }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border h-[300px] flex items-center justify-center text-gray-400">
        No revenue data available
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4">Revenue Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

          <XAxis
            dataKey="period"
            tick={{ fontSize: 12 }}
          />

          <YAxis
            tickFormatter={(value) =>
              `Rp ${Number(value).toLocaleString()}`
            }
            tick={{ fontSize: 12 }}
          />

          <Tooltip
            formatter={(value) => {
                const numericValue = Number(value ?? 0);
                return [`Rp ${numericValue.toLocaleString()}`, "Revenue"];
            }}
            />

          <Legend />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#2563eb"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
