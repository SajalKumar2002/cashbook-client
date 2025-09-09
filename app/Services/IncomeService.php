<?php

namespace App\Services;

use App\Repositories\Interfaces\IncomeRepositoryInterface;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class IncomeService
{
    /**
     * @var IncomeRepositoryInterface
     */
    protected $incomeRepository;

    /**
     * IncomeService constructor.
     */
    public function __construct(IncomeRepositoryInterface $incomeRepository)
    {
        $this->incomeRepository = $incomeRepository;
    }

    /**
     * Get all incomes
     *
     * @return mixed
     */
    public function getAllIncomes()
    {
        return $this->incomeRepository->all();
    }

    /**
     * Get income by ID
     *
     * @return mixed
     */
    public function getIncomeById(int $id)
    {
        return $this->incomeRepository->find($id);
    }

    /**
     * Create new income
     *
     * @return mixed
     *
     * @throws ValidationException
     */
    public function createIncome(array $data)
    {
        $this->validateIncome($data);

        return $this->incomeRepository->create($data);
    }

    /**
     * Update income
     *
     * @return mixed
     *
     * @throws ValidationException
     */
    public function updateIncome(int $id, array $data)
    {
        $this->validateIncome($data);

        return $this->incomeRepository->update($id, $data);
    }

    /**
     * Delete income
     *
     * @return bool
     */
    public function deleteIncome(int $id)
    {
        return $this->incomeRepository->delete($id);
    }

    /**
     * Get incomes by date range
     *
     * @return mixed
     */
    public function getIncomesByDateRange(string $startDate, string $endDate)
    {
        return $this->incomeRepository->getByDateRange($startDate, $endDate);
    }

    /**
     * Get total income amount
     */
    public function getTotalIncomeAmount(?string $startDate = null, ?string $endDate = null): float
    {
        return $this->incomeRepository->getTotalAmount($startDate, $endDate);
    }

    /**
     * Validate income data
     *
     * @throws ValidationException
     */
    protected function validateIncome(array $data)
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
