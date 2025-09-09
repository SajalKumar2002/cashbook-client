<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->date('transaction_date');
            $table->string('voucher_number')->nullable();
            $table->string('account_number')->nullable();
            $table->string('paid_to');
            $table->string('village')->nullable();
            $table->string('check_number')->nullable();

            // Cash amounts
            $table->decimal('cash_amount', 12, 2)->default(0);
            $table->decimal('transfer_amount', 12, 2)->default(0);

            // Share return
            $table->decimal('share_return', 12, 2)->default(0);

            // Loans given to farmer members
            $table->decimal('loan_large_farmers_cash', 12, 2)->default(0);
            $table->decimal('loan_large_farmers_fertilizer', 12, 2)->default(0);
            $table->decimal('loan_small_farmers_cash', 12, 2)->default(0);
            $table->decimal('loan_small_farmers_fertilizer', 12, 2)->default(0);

            // Medium term loan
            $table->decimal('medium_term_loan', 12, 2)->default(0);

            // Consumer loans to members
            $table->decimal('consumer_loan', 12, 2)->default(0);

            // Deposit returns
            $table->decimal('deposit_return_members', 12, 2)->default(0);
            $table->decimal('deposit_return_non_members', 12, 2)->default(0);
            $table->decimal('rural_savings_center', 12, 2)->default(0);
            $table->decimal('committee_deposit', 12, 2)->default(0);

            // Loans repaid to cooperative bank
            $table->decimal('loan_repaid_large_farmers', 12, 2)->default(0);
            $table->decimal('loan_repaid_small_farmers', 12, 2)->default(0);
            $table->decimal('loan_repaid_consumer', 12, 2)->default(0);
            $table->decimal('loan_repaid_medium_term', 12, 2)->default(0);
            $table->decimal('loan_repaid_cash_carry', 12, 2)->default(0);

            // Interest paid
            $table->decimal('interest_on_loans', 12, 2)->default(0);
            $table->decimal('interest_on_deposits', 12, 2)->default(0);

            // Payments to cooperative bank
            $table->decimal('coop_bank_managerial', 12, 2)->default(0);
            $table->decimal('coop_bank_ccl', 12, 2)->default(0);
            $table->decimal('coop_bank_fertilizer_ccr', 12, 2)->default(0);
            $table->decimal('coop_bank_cash_carry', 12, 2)->default(0);
            $table->decimal('iffco_kribhco', 12, 2)->default(0);
            $table->decimal('committees_payment', 12, 2)->default(0);

            // Goods purchased
            $table->decimal('purchase_fertilizer', 12, 2)->default(0);
            $table->decimal('purchase_item1', 12, 2)->default(0);
            $table->decimal('purchase_item2', 12, 2)->default(0);
            $table->decimal('purchase_item3', 12, 2)->default(0);
            $table->decimal('purchase_stationery', 12, 2)->default(0);
            $table->decimal('purchase_dead_stock', 12, 2)->default(0);

            // Other expenses
            $table->decimal('misc_expenses', 12, 2)->default(0);
            $table->decimal('member_payments', 12, 2)->default(0);
            $table->decimal('bank_payments', 12, 2)->default(0);
            $table->decimal('other_expenses', 12, 2)->default(0);
            $table->decimal('cash_balance', 12, 2)->default(0);

            $table->string('signature')->nullable();
            $table->text('notes')->nullable();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('expenses');
    }
};
