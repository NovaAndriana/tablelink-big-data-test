<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;

class TransactionFilter
{
    public function apply(Builder $query, array $filters): Builder
    {
        if (!empty($filters['start_date'])) {
            $query->whereDate('transactions.created_at', '>=', $filters['start_date']);
        }

        if (!empty($filters['end_date'])) {
            $query->whereDate('transactions.created_at', '<=', $filters['end_date']);
        }

        if (!empty($filters['item_id'])) {
            $query->where('transactions.item_id', $filters['item_id']);
        }

        if (!empty($filters['user_type'])) {
            $query->whereHas('buyer', function ($q) use ($filters) {
                $q->where('type', $filters['user_type']);
            });
        }

        return $query;
    }
}
