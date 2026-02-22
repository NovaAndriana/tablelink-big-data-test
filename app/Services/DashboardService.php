<?php

namespace App\Services;

use App\Models\Transaction;
use App\Models\Item;
use App\Models\User;
use App\Filters\TransactionFilter;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

class DashboardService
{
    protected TransactionFilter $filter;

    public function __construct(TransactionFilter $filter)
    {
        $this->filter = $filter;
    }

    public function summary(array $filters)
    {
        return Cache::remember('summary_' . md5(json_encode($filters)), 60, function () use ($filters) {

            $query = $this->filter->apply(Transaction::query(), $filters);

            return [
                'total_revenue' => $query->clone()->sum(DB::raw('price * quantity')),
                'total_transactions' => $query->clone()->count(),
                'total_items' => Item::count(),
                'total_users' => User::count(),
            ];
        });
    }

    public function revenueTrend(array $filters)
    {
        $query = $this->filter->apply(Transaction::query(), $filters);

        $groupFormat = $this->groupByPeriod($filters['period'] ?? 'monthly');

        return $query
            ->selectRaw("$groupFormat as period")
            ->selectRaw("SUM(price * quantity) as revenue")
            ->groupBy('period')
            ->orderBy('period')
            ->get();
    }

    public function topItems(array $filters)
    {
        $query = $this->filter->apply(Transaction::query(), $filters);

        return $query
            ->join('items', 'transactions.item_id', '=', 'items.id')
            ->selectRaw('items.item_name, SUM(quantity) as total_sold')
            ->groupBy('items.item_name')
            ->orderByDesc('total_sold')
            ->limit(5)
            ->get();
    }

    public function distribution(array $filters)
    {
        $query = $this->filter->apply(Transaction::query(), $filters);

        return $query
            ->join('users', 'transactions.buyer_id', '=', 'users.id')
            ->selectRaw('users.type, COUNT(*) as total')
            ->groupBy('users.type')
            ->get();
    }

    public function transactions(array $filters)
    {
        $query = $this->filter->apply(Transaction::with(['buyer', 'seller', 'item']), $filters);

        return $query->paginate(20);
    }

    private function groupByPeriod(string $period)
    {
        return match ($period) {
            'daily' => "DATE(created_at)",
            'weekly' => "YEARWEEK(created_at)",
            default => "DATE_FORMAT(created_at, '%Y-%m')",
        };
    }
}
