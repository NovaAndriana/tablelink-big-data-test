import { useFilter } from "../../context/FilterContext.js";
import { useState } from "react";

export const DashboardFilter = () => {
  const { filters, setFilters } = useFilter();
  const [localFilters, setLocalFilters] = useState(filters);

  const applyFilter = () => {
    setFilters(localFilters);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">

        {/* Period */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Period
          </label>
          <select
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={localFilters.period}
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                period: e.target.value as "daily" | "weekly" | "monthly",
              })
            }
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Start Date
          </label>
          <input
            type="date"
            value={localFilters.start_date || ""}
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                start_date: e.target.value,
              })
            }
          />
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            End Date
          </label>
          <input
            type="date"
            value={localFilters.end_date || ""}
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                end_date: e.target.value,
              })
            }
          />
        </div>

        {/* User Type */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            User Type
          </label>
          <select
            value={localFilters.user_type || ""}
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                user_type: e.target.value,
              })
            }
          >
            <option value="">All</option>
            <option value="domestic">Domestic</option>
            <option value="foreign">Foreign</option>
          </select>
        </div>

        {/* Apply Button */}
        <button
          onClick={applyFilter}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 transition font-medium"
        >
          Apply
        </button>

      </div>
    </div>
  );
};
