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
        Schema::create('incomes', function (Blueprint $table) {
            $table->id();
            $table->date('transaction_date');
            $table->string('receipt_number')->nullable();
            $table->string('account_number')->nullable();
            $table->string('received_from');
            $table->string('village')->nullable();

            // Total amount received
            $table->decimal('cash', 12, 2)->default(0);
            $table->decimal('by_transfer', 12, 2)->default(0);
            $table->decimal('share_from_members', 12, 2)->default(0);
            $table->decimal('interest_from_members', 12, 2)->default(0);
            $table->decimal('interest_from_other_sources', 12, 2)->default(0);

            // Loan repayment from members
            // By the committee
            $table->decimal('committee_short_term_large_farmers', 12, 2)->default(0);
            $table->decimal('committee_short_term_small_farmers', 12, 2)->default(0);
            $table->decimal('committee_medium_term_loan', 12, 2)->default(0);
            $table->decimal('committee_consumer_members', 12, 2)->default(0);
            $table->decimal('committee_outstanding_loan', 12, 2)->default(0);

            // By other sources
            $table->decimal('other_short_term_large_farmers', 12, 2)->default(0);
            $table->decimal('other_short_term_small_farmers', 12, 2)->default(0);
            $table->decimal('other_medium_term_loan', 12, 2)->default(0);
            $table->decimal('other_consumer_members', 12, 2)->default(0);
            $table->decimal('other_outstanding_loan', 12, 2)->default(0);

            // Deposits
            $table->decimal('deposit_from_members', 12, 2)->default(0);
            $table->decimal('deposit_from_non_members', 12, 2)->default(0);
            $table->decimal('rural_savings_center', 12, 2)->default(0);
            $table->decimal('to_the_committee', 12, 2)->default(0);

            // Loans from cooperative bank
            $table->decimal('loan_short_term_large_farmers', 12, 2)->default(0);
            $table->decimal('loan_short_term_small_farmers', 12, 2)->default(0);
            $table->decimal('loan_medium_term', 12, 2)->default(0);
            $table->decimal('loan_cash_and_carry', 12, 2)->default(0);

            // Deposit and other funds returned
            $table->decimal('coop_bank_managerial_expenses', 12, 2)->default(0);
            $table->decimal('coop_bank_ccl', 12, 2)->default(0);
            $table->decimal('coop_bank_fertilizer_ccr', 12, 2)->default(0);
            $table->decimal('coop_bank_cash_and_carry', 12, 2)->default(0);
            $table->decimal('iffco_kribhco', 12, 2)->default(0);
            $table->decimal('from_committees', 12, 2)->default(0);

            // Amount from sale of goods
            $table->decimal('sale_fertilizer', 12, 2)->default(0);
            $table->decimal('sale_item1', 12, 2)->default(0);
            $table->decimal('sale_item2', 12, 2)->default(0);
            $table->decimal('sale_item3', 12, 2)->default(0);
            $table->decimal('sale_item4', 12, 2)->default(0);
            $table->decimal('sale_dead_stock', 12, 2)->default(0);

            // Other from members
            $table->decimal('other_admission_fee', 12, 2)->default(0);
            $table->decimal('other_contribution', 12, 2)->default(0);
            $table->decimal('other_building', 12, 2)->default(0);
            $table->decimal('other_penalty', 12, 2)->default(0);
            $table->decimal('other_miscellaneous', 12, 2)->default(0);

            // Other income
            $table->decimal('other_from_bank', 12, 2)->default(0);
            $table->decimal('other_income', 12, 2)->default(0);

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
        Schema::dropIfExists('incomes');
    }
};
