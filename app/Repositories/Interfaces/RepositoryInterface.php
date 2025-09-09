<?php

namespace App\Repositories\Interfaces;

interface RepositoryInterface
{
    /**
     * Get all resources
     *
     * @return mixed
     */
    public function all(array $columns = ['*']);

    /**
     * Find resource by id
     *
     * @return mixed
     */
    public function find(int $id);

    /**
     * Create new resource
     *
     * @return mixed
     */
    public function create(array $data);

    /**
     * Update resource
     *
     * @return mixed
     */
    public function update(int $id, array $data);

    /**
     * Delete resource
     *
     * @return bool
     */
    public function delete(int $id);
}
