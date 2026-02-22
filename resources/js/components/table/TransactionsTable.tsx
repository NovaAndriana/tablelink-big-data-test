import { useEffect, useState } from "react";
import { dashboardApi } from "../../services/dashboardApi.js";
import { useFilter } from "../../context/FilterContext.js";

type Transaction = {
  id: string;
  buyer?: { name: string };
  seller?: { name: string };
  item?: { item_name: string };
  quantity: number;
  price: number;
  created_at: string;
};

export default function TransactionsTable() {
  const { filters } = useFilter();

  const [data, setData] = useState<Transaction[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const response = await dashboardApi.transactions({
        ...filters,
        page,
        search,
      });

      setData(response.data.data);
      setMeta(response.data.meta);
      setLoading(false);
    };

    load();
  }, [filters, page, search]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Transactions</h2>

        <input
          placeholder="Search buyer, seller, item..."
          className="border border-gray-300 rounded-lg px-3 py-2 w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600 uppercase text-xs">
              <th className="px-4 py-3 text-left">Buyer</th>
              <th className="px-4 py-3 text-left">Seller</th>
              <th className="px-4 py-3 text-left">Item</th>
              <th className="px-4 py-3 text-right">Quantity</th>
              <th className="px-4 py-3 text-right">Total Price</th>
              <th className="px-4 py-3 text-right">Date</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-500">
                  Loading data...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-gray-400">
                  No transactions found
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={row.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">{row.buyer?.name}</td>
                  <td className="px-4 py-3">{row.seller?.name}</td>
                  <td className="px-4 py-3">{row.item?.item_name}</td>
                  <td className="px-4 py-3 text-right">
                    {row.quantity.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    Rp {(row.price * row.quantity).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-500">
                    {new Date(row.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {meta && (
        <div className="flex justify-between items-center mt-6">
          <button
            disabled={!meta.prev_page_url}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">
            Page {meta.current_page} of {meta.last_page}
          </span>

          <button
            disabled={!meta.next_page_url}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
