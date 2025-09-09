<?php

namespace App\Repositories\Eloquent;

use App\Models\Income;
use App\Repositories\Interfaces\IncomeRepositoryInterface;

class IncomeRepository extends BaseRepository implements IncomeRepositoryInterface
{
    /**
     * IncomeRepository constructor.
     */
    public function __construct(Income $model)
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
