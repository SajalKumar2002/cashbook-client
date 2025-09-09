<?php

namespace App\Repositories\Interfaces;

interface ExpenseRepositoryInterface extends RepositoryInterface
{
    /**
     * Get expenses by date range
     *
     * @return mixed
     */
    public function getByDateRange(string $startDate, string $endDate);

    /**
     * Get total expense amount
     */
    public function getTotalAmount(?string $startDate = null, ?string $endDate = null): float;
}
