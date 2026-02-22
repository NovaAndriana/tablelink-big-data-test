import { useDashboard } from "../hooks/useDashboard.js";
import RevenueLineChart from "../components/charts/RevenueLineChart.js";
import TopItemsBarChart from "../components/charts/TopItemsBarChart.js";
import DistributionPieChart from "../components/charts/DistributionPieChart.js";
import { DashboardFilter } from "../components/filters/DashboardFilter.js";
import TransactionsTable from "../components/table/TransactionsTable.js";
import Card from "../components/ui/Card.js";

export default function Dashboard() {
  const { summary, trend, topItems, distribution } = useDashboard();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Transaction Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Analyze transaction trends and item performance
          </p>
        </div>

        {/* Filter */}
        <DashboardFilter />

        {/* Summary Section */}
        {summary && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <Card>
              <p className="text-sm text-gray-500">Total Transactions</p>
              <h2 className="text-3xl font-bold mt-2 text-gray-800">
                {summary.total_transactions?.toLocaleString()}
              </h2>
            </Card>

            <Card>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <h2 className="text-3xl font-bold mt-2 text-gray-800">
                Rp {summary.total_revenue?.toLocaleString()}
              </h2>
            </Card>

            <Card>
              <p className="text-sm text-gray-500">Avg Price</p>
              <h2 className="text-3xl font-bold mt-2 text-gray-800">
                Rp {summary.average_price?.toLocaleString()}
              </h2>
            </Card>
          </div>
        )}

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Revenue */}
          <div className="xl:col-span-2">
            <Card title="Revenue Trend">
              <RevenueLineChart data={trend} />
            </Card>
          </div>

          {/* Distribution */}
          <Card title="User Distribution">
            <DistributionPieChart data={distribution} />
          </Card>

          {/* Top Items */}
          <div className="xl:col-span-3">
            <Card title="Top Selling Items">
              <TopItemsBarChart data={topItems} />
            </Card>
          </div>
        </div>

        {/* Transactions */}
        <Card title="Transactions">
          <TransactionsTable />
        </Card>

      </div>
    </div>
  );
}
