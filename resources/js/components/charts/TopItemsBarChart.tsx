import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

type TopItem = {
  item_name: string;
  total_sold: number;
};

type Props = {
  data: TopItem[];
};

export default function TopItemsBarChart({ data }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border h-[300px] flex items-center justify-center text-gray-400">
        No top items data available
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4">Top Selling Items</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

          <XAxis
            dataKey="item_name"
            tick={{ fontSize: 12 }}
          />

          <YAxis
            tickFormatter={(value) =>
              Number(value).toLocaleString()
            }
            tick={{ fontSize: 12 }}
          />

          <Tooltip
            formatter={(value) => {
              const numericValue = Number(value ?? 0);
              return [numericValue.toLocaleString(), "Total Sold"];
            }}
          />

          <Legend />

          <Bar
            dataKey="total_sold"
            fill="#2563eb"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
