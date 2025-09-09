<?php

namespace App\Repositories\Interfaces;

interface IncomeRepositoryInterface extends RepositoryInterface
{
    /**
     * Get incomes by date range
     *
     * @return mixed
     */
    public function getByDateRange(string $startDate, string $endDate);

    /**
     * Get total income amount
     */
    public function getTotalAmount(?string $startDate = null, ?string $endDate = null): float;
}
