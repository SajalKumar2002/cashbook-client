import React, { useState } from "react";
import { FileX, Save, X, Edit, Check } from "lucide-react";

// Sample data - in a real app, this would come from an API
const Data = [];

const TableBody = ({ newRow, onToggleRow }) => {
    const [editingRow, setEditingRow] = useState(null);
    const [formData, setFormData] = useState({});

    // Field definitions - these match the data structure
    const fields = [
        { name: "voucherNumber", type: "text" },
        { name: "accountPage", type: "text" },
        { name: "paidTo", type: "text" },
        { name: "village", type: "text" },
        { name: "checkNumber", type: "text" },

        // Total amount paid
        { name: "totalAmountPaid.cash", type: "number" },
        { name: "totalAmountPaid.byTransfer", type: "number" },

        // Share return
        { name: "shareReturn", type: "number" },

        // Loan given to farmers
        { name: "loanGivenToFarmers.largeFarmers.cash", type: "number" },
        { name: "loanGivenToFarmers.largeFarmers.fertilizer", type: "number" },
        { name: "loanGivenToFarmers.smallFarmers.cash", type: "number" },
        { name: "loanGivenToFarmers.smallFarmers.fertilizer", type: "number" },

        // Medium term loan
        { name: "mediumTermLoan", type: "number" },

        // Short term consumption loan to members
        { name: "shortTermConsumptionLoanToMembers", type: "number" },

        // Deposit return
        { name: "depositReturn.toMembers", type: "number" },
        { name: "depositReturn.toNonMembers", type: "number" },
        { name: "depositReturn.ruralSavingsCenter", type: "number" },
        { name: "depositReturn.toCommittee", type: "number" },

        // Loan repaid to cooperative bank
        { name: "loanRepaidToCooperativeBank.shortTermLoan.largeFarmers", type: "number" },
        { name: "loanRepaidToCooperativeBank.shortTermLoan.smallFarmers", type: "number" },
        { name: "loanRepaidToCooperativeBank.nonFarmerConsumption", type: "number" },
        { name: "loanRepaidToCooperativeBank.mediumTerm", type: "number" },
        { name: "loanRepaidToCooperativeBank.cashAndCarry", type: "number" },

        // Interest paid
        { name: "interestPaid.onLoan", type: "number" },
        { name: "interestPaid.onDeposits", type: "number" },

        // Money invested or paid
        { name: "moneyInvestedOrPaid.toCooperativeBank.managerialAccount", type: "number" },
        { name: "moneyInvestedOrPaid.toCooperativeBank.ccl", type: "number" },
        { name: "moneyInvestedOrPaid.toCooperativeBank.cashAndCarry", type: "number" },
        { name: "moneyInvestedOrPaid.toCooperativeBank.other", type: "number" },
        { name: "moneyInvestedOrPaid.iffcoKribhco", type: "number" },
        { name: "moneyInvestedOrPaid.fromCommittees", type: "number" },

        // Goods purchased
        { name: "goodsPurchased.purchasedGoods.fertilizer", type: "number" },
        { name: "goodsPurchased.purchasedGoods.empty1", type: "number" },
        { name: "goodsPurchased.purchasedGoods.empty2", type: "number" },
        { name: "goodsPurchased.purchasedGoods.empty3", type: "number" },
        { name: "goodsPurchased.stationery", type: "number" },
        { name: "goodsPurchased.deadStock", type: "number" },

        // Other fields
        { name: "miscExpenses", type: "number" },
        { name: "otherMoneyGivenToMembers", type: "number" },
        { name: "otherMoneyGivenByCentralBankOrBank", type: "number" },
        { name: "otherExpenses", type: "number" },
        { name: "remainingCash", type: "number" },
        { name: "signature", type: "text" }
    ];

    const handleInputChange = (e, fieldName) => {
        const { value } = e.target;
        setFormData(prev => {
            // Handle nested paths (e.g. "totalAmountPaid.cash")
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
                    <td className="p-0 position-sticky z-1 start-0 bg-secondary text-white">{index + 1}</td>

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
