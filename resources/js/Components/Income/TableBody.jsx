import React, { useState } from "react";
import Data from "@/data/IncomeData.json";
import { FileX, Save, X, Edit, Check } from "lucide-react";

const TableBody = ({ newRow, onToggleRow }) => {
    const [editingRow, setEditingRow] = useState(null);
    const [formData, setFormData] = useState({});

    // Field definitions - these match the data structure
    const fields = [
        { name: "transactionDate", type: "text" },
        { name: "receiptNumber", type: "text" },
        { name: "accountNumber", type: "text" },
        { name: "receivedFrom", type: "text" },
        { name: "village", type: "text" },

        // Total amount received
        { name: "totalAmountReceived.cash", type: "number" },
        { name: "totalAmountReceived.byTransfer", type: "number" },
        { name: "totalAmountReceived.shareFromMembers", type: "number" },
        { name: "totalAmountReceived.interestFromMembers", type: "number" },
        { name: "totalAmountReceived.interestFromOtherSources", type: "number" },

        // Loan repayment from members
        { name: "loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers", type: "number" },
        { name: "loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers", type: "number" },
        { name: "loanRepaymentFromMembers.byTheCommittee.mediumTermLoan", type: "number" },
        { name: "loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers", type: "number" },
        { name: "loanRepaymentFromMembers.byTheCommittee.outstandingLoan", type: "number" },

        // Deposit
        { name: "deposit.depositFromMembers.depositFromMembers", type: "number" },
        { name: "deposit.depositFromMembers.depositFromNonMembers", type: "number" },
        { name: "deposit.ruralSavingsCenter", type: "number" },
        { name: "deposit.toTheCommittee", type: "number" },

        // Loan from cooperative bank
        { name: "loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers", type: "number" },
        { name: "loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers", type: "number" },
        { name: "loanFromCooperativeBank.loanMediumTerm", type: "number" },
        { name: "loanFromCooperativeBank.loanCashAndCarry", type: "number" },

        // Deposit and other funds returned
        { name: "depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses", type: "number" },
        { name: "depositAndOtherFundsReturned.toCooperativeBank.ccl", type: "number" },
        { name: "depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr", type: "number" },
        { name: "depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry", type: "number" },
        { name: "depositAndOtherFundsReturned.iffcoKribhco", type: "number" },
        { name: "depositAndOtherFundsReturned.fromCommittees", type: "number" },

        // Amount from sale of goods
        { name: "amountFromSaleOfGoods.saleOfGoods.saleFertilizer", type: "number" },
        { name: "amountFromSaleOfGoods.saleOfGoods.saleEmpty1", type: "number" },
        { name: "amountFromSaleOfGoods.saleOfGoods.saleEmpty2", type: "number" },
        { name: "amountFromSaleOfGoods.saleOfGoods.saleEmpty3", type: "number" },
        { name: "amountFromSaleOfGoods.saleOfGoods.saleEmpty4", type: "number" },
        { name: "amountFromSaleOfGoods.saleDeadStock", type: "number" },

        // Other from members
        { name: "otherFromMembers.otherAdmissionFee", type: "number" },
        { name: "otherFromMembers.otherContribution", type: "number" },
        { name: "otherFromMembers.otherBuilding", type: "number" },
        { name: "otherFromMembers.otherPenalty", type: "number" },
        { name: "otherFromMembers.otherMiscellaneous", type: "number" },

        // Other fields
        { name: "otherFromBank", type: "number" },
        { name: "otherIncome", type: "number" }
    ];

    const handleInputChange = (e, fieldName) => {
        const { value } = e.target;
        setFormData(prev => {
            // Handle nested paths (e.g. "totalAmountReceived.cash")
            const path = fieldName.split('.');
            const newData = { ...prev };

            let current = newData;
            for (let i = 0; i < path.length - 1; i++) {
                if (!current[path[i]]) {
                    current[path[i]] = {};
                }
                current = current[path[i]];
            }

            current[path[path.length - 1]] = value;
            return newData;
        });
    };

    const handleSaveRow = () => {
        console.log("Saving new row:", formData);
        // Here you would typically save the data to the backend
        setFormData({});
        onToggleRow();
    };

    const handleEditRow = (index, data) => {
        setEditingRow(index);
        setFormData({ ...data });
    };

    const handleUpdateRow = (index) => {
        console.log("Updating row:", index, formData);
        // Here you would typically update the data in the backend
        setEditingRow(null);
        setFormData({});
    };

    const handleCancelEdit = () => {
        setEditingRow(null);
        setFormData({});
    };

    // Helper function to get nested value from an object
    const getNestedValue = (obj, path) => {
        const keys = path.split('.');
        return keys.reduce((o, k) => (o || {})[k], obj);
    };

    if (Data.length === 0 && !newRow) {
        return (
            <tbody className="text-center align-middle table-light">
                <tr>
                    <td colSpan={fields.length + 2} className="text-center py-3">
                        <div className="d-flex flex-column align-items-center text-secondary">
                            <FileX size={20} className="mb-1" />
                            <span className="fs-7">No records found</span>
                        </div>
                    </td>
                </tr>
            </tbody>
        );
    }

    return (
        <tbody className="text-center align-middle table-light">
            {/* Add new row form */}
            {newRow && (
                <tr className="table-primary">
                    <td className="p-0 position-sticky z-1 start-0 bg-secondary">#</td>
                    {fields.map((field, idx) => (
                        <td key={idx} className="py-1 px-2">
                            <input
                                type={field.type}
                                className="form-control form-control-sm"
                                value={getNestedValue(formData, field.name) || ""}
                                onChange={(e) => handleInputChange(e, field.name)}
                            />
                        </td>
                    ))}
                    <td className="py-1 px-2">
                        <div className="d-flex gap-1 justify-content-center">
                            <button
                                type="button"
                                className="btn btn-sm btn-success"
                                onClick={handleSaveRow}
                            >
                                <Save size={14} />
                            </button>
                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={onToggleRow}
                            >
                                <X size={14} />
                            </button>
                        </div>
                    </td>
                </tr>
            )}

            {/* Data rows */}
            {Data.map((record, index) => (
                <tr key={record.id || index} className={editingRow === index ? "table-warning" : ""}>
                    <td className="position-sticky z-1 start-0 ">{index + 1}</td>

                    {fields.map((field, idx) => (
                        <td key={idx} className="py-1 px-2">
                            {editingRow === index ? (
                                <input
                                    type={field.type}
                                    className="form-control form-control-sm"
                                    value={getNestedValue(formData, field.name) || ""}
                                    onChange={(e) => handleInputChange(e, field.name)}
                                />
                            ) : (
                                getNestedValue(record, field.name) || ""
                            )}
                        </td>
                    ))}

                    <td className="py-1 px-2">
                        <div className="d-flex gap-1 justify-content-center">
                            {editingRow === index ? (
                                <>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-success"
                                        onClick={() => handleUpdateRow(index)}
                                    >
                                        <Check size={14} />
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-secondary"
                                        onClick={handleCancelEdit}
                                    >
                                        <X size={14} />
                                    </button>
                                </>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={() => handleEditRow(index, record)}
                                >
                                    <Edit size={14} />
                                </button>
                            )}
                        </div>
                    </td>
                </tr>
            ))}
        </tbody>
    );
};

export default TableBody;
