import React, { useCallback, useState } from "react";

const CreditTableRow = ({ data, index, onUpdateData }) => {
    const [rowValue, setRowValue] = useState(data);
    const [editingCell, setEditingCell] = useState(null);

    const [editableRow, setEditableRow] = useState();

    const HandleEntireRowEdit = (index) => {
        if (confirm("Do you want to edit the entire row?")) {
            setEditableRow(index);
        }
    };

    const handleCellDoubleClick = useCallback((fieldPath) => {
        setEditingCell(fieldPath);
    }, []);

    const handleInputChange = useCallback((e, fieldPath) => {
        const value = e.target.value;
        setRowValue((prev) => {
            const updated = { ...prev };
            setNestedValue(updated, fieldPath, value);
            return updated;
        });
    }, []);

    const handleSave = useCallback(
        (fieldPath) => {
            setEditingCell(null);
            // Call parent component to update the main data
            if (onUpdateData) {
                onUpdateData(index, rowValue);
            }
        },
        [index, rowValue, onUpdateData]
    );

    const handleKeyPress = useCallback(
        (e, fieldPath) => {
            if (e.key === "Enter" && e.key === "Tab") {
                handleSave(fieldPath);
            } else if (e.key === "Escape") {
                setEditingCell(null);
                // Reset to original value
                setRowValue(data);
                setEditableRow("");
            }
        },
        [data, handleSave]
    );

    const setNestedValue = (obj, path, value) => {
        const keys = path.split(".");
        let current = obj;

        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];
            if (!current[key] || typeof current[key] !== "object") {
                current[key] = {};
            }
            current = current[key];
        }

        current[keys[keys.length - 1]] = value;
    };

    const getNestedValue = (obj, path) => {
        return path.split(".").reduce((current, key) => current?.[key], obj);
    };

    const EditableCell = ({ fieldPath, value, className = "", id }) => {
        const isEditing = editingCell === fieldPath;

        if (isEditing || id === editableRow) {
            return (
                <td className={className}>
                    <input className="form-control" value={value || ""} onChange={(e) => handleInputChange(e, fieldPath)} onBlur={() => handleSave(fieldPath)} onKeyDown={(e) => handleKeyPress(e, fieldPath)} />
                </td>
            );
        }

        return (
            <td className={`editable-cell ${className}`} onDoubleClick={() => handleCellDoubleClick(fieldPath)} style={{ cursor: "pointer" }} title="Double-click to edit">
                {value || ""}
            </td>
        );
    };

    return (
        <tr key={index} className="editable-row">
            <td className="position-sticky z-1 start-0">{index + 1}</td>

            <EditableCell id={index} fieldPath="transactionDate" value={rowValue.transactionDate} />
            <EditableCell id={index} fieldPath="receiptNumber" value={rowValue.receiptNumber} />
            <EditableCell id={index} fieldPath="accountNumber" value={rowValue.accountNumber} />
            <EditableCell id={index} fieldPath="receivedFrom" value={rowValue.receivedFrom} />
            <EditableCell id={index} fieldPath="village" value={rowValue.village} />

            {/* कुल रुपया जो मिला */}
            <EditableCell id={index} fieldPath="totalAmountReceived.cash" value={getNestedValue(rowValue, "totalAmountReceived.cash")} />
            <EditableCell id={index} fieldPath="totalAmountReceived.byTransfer" value={getNestedValue(rowValue, "totalAmountReceived.byTransfer")} />
            <EditableCell id={index} fieldPath="totalAmountReceived.shareFromMembers" value={getNestedValue(rowValue, "totalAmountReceived.shareFromMembers")} />
            <EditableCell id={index} fieldPath="totalAmountReceived.interestFromMembers" value={getNestedValue(rowValue, "totalAmountReceived.interestFromMembers")} />
            <EditableCell id={index} fieldPath="totalAmountReceived.interestFromOtherSources" value={getNestedValue(rowValue, "totalAmountReceived.interestFromOtherSources")} />

            {/* वापसी ऋण सदस्यों से */}
            <EditableCell id={index} fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers")} />
            <EditableCell id={index} fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers")} />
            <EditableCell id={index} fieldPath="loanRepaymentFromMembers.byTheCommittee.mediumTermLoan" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.mediumTermLoan")} />
            <EditableCell id={index} fieldPath="loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers")} />
            <EditableCell id={index} fieldPath="loanRepaymentFromMembers.byTheCommittee.outstandingLoan" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.outstandingLoan")} />

            {/* अमानत */}
            <EditableCell id={index} fieldPath="deposit.depositFromMembers.depositFromMembers" value={getNestedValue(rowValue, "deposit.depositFromMembers.depositFromMembers")} />
            <EditableCell id={index} fieldPath="deposit.depositFromMembers.depositFromNonMembers" value={getNestedValue(rowValue, "deposit.depositFromMembers.depositFromNonMembers")} />
            <EditableCell id={index} fieldPath="deposit.ruralSavingsCenter" value={getNestedValue(rowValue, "deposit.ruralSavingsCenter")} />
            <EditableCell id={index} fieldPath="deposit.toTheCommittee" value={getNestedValue(rowValue, "deposit.toTheCommittee")} />

            {/* ऋण जो सहकारी बैंक से मिला */}
            <EditableCell id={index} fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers")} />
            <EditableCell id={index} fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers")} />
            <EditableCell id={index} fieldPath="loanFromCooperativeBank.loanMediumTerm" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanMediumTerm")} />
            <EditableCell id={index} fieldPath="loanFromCooperativeBank.loanCashAndCarry" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanCashAndCarry")} />

            {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
            <EditableCell id={index} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses")} />
            <EditableCell id={index} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.ccl" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.ccl")} />
            <EditableCell id={index} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr")} />
            <EditableCell id={index} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry")} />
            <EditableCell id={index} fieldPath="depositAndOtherFundsReturned.iffcoKribhco" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.iffcoKribhco")} />
            <EditableCell id={index} fieldPath="depositAndOtherFundsReturned.fromCommittees" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.fromCommittees")} />

            {/* मूल्य जो माल विक्रय से मिला */}
            <EditableCell id={index} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleFertilizer" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleFertilizer")} />
            <EditableCell id={index} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty1" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty1")} />
            <EditableCell id={index} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty2" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty2")} />
            <EditableCell id={index} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty3" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty3")} />
            <EditableCell id={index} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty4" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty4")} />
            <EditableCell id={index} fieldPath="amountFromSaleOfGoods.saleDeadStock" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleDeadStock")} />

            {/* अन्य धन जो सदस्यों से मिला */}
            <EditableCell id={index} fieldPath="otherFromMembers.otherAdmissionFee" value={getNestedValue(rowValue, "otherFromMembers.otherAdmissionFee")} />
            <EditableCell id={index} fieldPath="otherFromMembers.otherContribution" value={getNestedValue(rowValue, "otherFromMembers.otherContribution")} />
            <EditableCell id={index} fieldPath="otherFromMembers.otherBuilding" value={getNestedValue(rowValue, "otherFromMembers.otherBuilding")} />
            <EditableCell id={index} fieldPath="otherFromMembers.otherPenalty" value={getNestedValue(rowValue, "otherFromMembers.otherPenalty")} />
            <EditableCell id={index} fieldPath="otherFromMembers.otherMiscellaneous" value={getNestedValue(rowValue, "otherFromMembers.otherMiscellaneous")} />

            {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला */}
            <EditableCell id={index} fieldPath="otherFromBank" value={rowValue.otherFromBank} />

            {/* अन्य आमदनी */}
            <EditableCell id={index} fieldPath="otherIncome" value={rowValue.otherIncome} />

            <td>
                <button className="btn btn-primary me-2" onClick={() => HandleEntireRowEdit(index)}>
                    EDIT ROW
                </button>
            </td>
        </tr>
    );
};

export default CreditTableRow;
