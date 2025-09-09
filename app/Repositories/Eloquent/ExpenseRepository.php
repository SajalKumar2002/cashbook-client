<?php

namespace App\Repositories\Eloquent;

use App\Models\Expense;
use App\Repositories\Interfaces\ExpenseRepositoryInterface;

class ExpenseRepository extends BaseRepository implements ExpenseRepositoryInterface
{
    /**
     * ExpenseRepository constructor.
     */
    public function __construct(Expense $model)
    {
        parent::__construct($model);
    }

    /**
     * {@inheritDoc}
     */
    public function getByDateRange(string $startDate, string $endDate)
    {
        return $this->model
            ->whereBetween('date', [$startDate, $endDate])
            ->orderBy('date', 'desc')
            ->get();
    }

    /**
     * {@inheritDoc}
     */
    public function getTotalAmount(?string $startDate = null, ?string $endDate = null): float
    {
        $query = $this->model->query();

        if ($startDate && $endDate) {
            $query->whereBetween('date', [$startDate, $endDate]);
        }

        return $query->sum('amount') ?? 0;
    }
}
