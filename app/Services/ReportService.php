<?php

namespace App\Services;

use App\Repositories\Interfaces\ExpenseRepositoryInterface;
use App\Repositories\Interfaces\IncomeRepositoryInterface;
use Illuminate\Support\Collection;

class ReportService
{
    /**
     * @var IncomeRepositoryInterface
     */
    protected $incomeRepository;

    /**
     * @var ExpenseRepositoryInterface
     */
    protected $expenseRepository;

    /**
     * ReportService constructor.
     */
    public function __construct(
        IncomeRepositoryInterface $incomeRepository,
        ExpenseRepositoryInterface $expenseRepository
    ) {
        $this->incomeRepository = $incomeRepository;
        $this->expenseRepository = $expenseRepository;
    }

    /**
     * Generate summary report
     */
    public function generateSummaryReport(?string $startDate = null, ?string $endDate = null): array
    {
        $totalIncome = $this->incomeRepository->getTotalAmount($startDate, $endDate);
        $totalExpense = $this->expenseRepository->getTotalAmount($startDate, $endDate);
        $balance = $totalIncome - $totalExpense;

        return [
            'total_income' => $totalIncome,
            'total_expense' => $totalExpense,
            'balance' => $balance,
            'period' => [
                'start_date' => $startDate,
                'end_date' => $endDate,
            ],
        ];
    }

    /**
     * Generate detailed report
     */
    public function generateDetailedReport(string $startDate, string $endDate): array
    {
        $incomes = $this->incomeRepository->getByDateRange($startDate, $endDate);
        $expenses = $this->expenseRepository->getByDateRange($startDate, $endDate);

        // Combine and sort by date
        $transactions = $this->combineAndSortTransactions($incomes, $expenses);

        return [
            'transactions' => $transactions,
            'summary' => $this->generateSummaryReport($startDate, $endDate),
        ];
    }

    /**
     * Combine and sort transactions by date
     */
    protected function combineAndSortTransactions(Collection $incomes, Collection $expenses): Collection
    {
        $incomes = $incomes->map(function ($income) {
            return [
                'id' => $income->id,
                'date' => $income->date,
                'description' => $income->description,
                'amount' => $income->amount,
                'type' => 'income',
            ];
        });

        $expenses = $expenses->map(function ($expense) {
            return [
                'id' => $expense->id,
                'date' => $expense->date,
                'description' => $expense->description,
                'amount' => $expense->amount,
                'type' => 'expense',
            ];
        });

        return $incomes->concat($expenses)
            ->sortByDesc('date')
            ->values();
    }
}
