<?php

namespace App\Services;

use App\Repositories\Interfaces\ExpenseRepositoryInterface;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class ExpenseService
{
    /**
     * @var ExpenseRepositoryInterface
     */
    protected $expenseRepository;

    /**
     * ExpenseService constructor.
     */
    public function __construct(ExpenseRepositoryInterface $expenseRepository)
    {
        $this->expenseRepository = $expenseRepository;
    }

    /**
     * Get all expenses
     *
     * @return mixed
     */
    public function getAllExpenses()
    {
        return $this->expenseRepository->all();
    }

    /**
     * Get expense by ID
     *
     * @return mixed
     */
    public function getExpenseById(int $id)
    {
        return $this->expenseRepository->find($id);
    }

    /**
     * Create new expense
     *
     * @return mixed
     *
     * @throws ValidationException
     */
    public function createExpense(array $data)
    {
        $this->validateExpense($data);

        return $this->expenseRepository->create($data);
    }

    /**
     * Update expense
     *
     * @return mixed
     *
     * @throws ValidationException
     */
    public function updateExpense(int $id, array $data)
    {
        $this->validateExpense($data);

        return $this->expenseRepository->update($id, $data);
    }

    /**
     * Delete expense
     *
     * @return bool
     */
    public function deleteExpense(int $id)
    {
        return $this->expenseRepository->delete($id);
    }

    /**
     * Get expenses by date range
     *
     * @return mixed
     */
    public function getExpensesByDateRange(string $startDate, string $endDate)
    {
        return $this->expenseRepository->getByDateRange($startDate, $endDate);
    }

    /**
     * Get total expense amount
     */
    public function getTotalExpenseAmount(?string $startDate = null, ?string $endDate = null): float
    {
        return $this->expenseRepository->getTotalAmount($startDate, $endDate);
    }

    /**
     * Validate expense data
     *
     * @throws ValidationException
     */
    protected function validateExpense(array $data)
    {
        $validator = Validator::make($data, [
            'date' => 'required|date',
            'amount' => 'required|numeric|min:0',
            'description' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            throw new ValidationException($validator);
        }
    }
}
