import React, { useCallback, useState } from "react";

const CreditTableRow = ({ data, index, onUpdateData }) => {
  const [rowValue, setRowValue] = useState(data);
  const [editingCell, setEditingCell] = useState(null);

  // Handle cell double-click to start editing
  const handleCellDoubleClick = useCallback((fieldPath) => {
    setEditingCell(fieldPath);
  }, []);

  // Handle input change
  const handleInputChange = useCallback((e, fieldPath) => {
    const value = e.target.value;
    setRowValue((prev) => {
      const updated = { ...prev };
      setNestedValue(updated, fieldPath, value);
      return updated;
    });
  }, []);

  // Handle saving (on blur or Enter key)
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

  // Handle key press events
  const handleKeyPress = useCallback(
    (e, fieldPath) => {
      if (e.key === "Enter") {
        handleSave(fieldPath);
      } else if (e.key === "Escape") {
        setEditingCell(null);
        // Reset to original value
        setRowValue(data);
      }
    },
    [data, handleSave]
  );

  // Utility function to set nested object values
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

  // Utility function to get nested object values
  const getNestedValue = (obj, path) => {
    return path.split(".").reduce((current, key) => current?.[key], obj);
  };

  // Reusable cell component for better performance
  const EditableCell = ({ fieldPath, value, className = "" }) => {
    const isEditing = editingCell === fieldPath;

    if (isEditing) {
      return (
        <td className={className}>
          <input className="form-control" value={value || ""} onChange={(e) => handleInputChange(e, fieldPath)} onBlur={() => handleSave(fieldPath)} onKeyDown={(e) => handleKeyPress(e, fieldPath)} autoFocus />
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
    <tr key={index}>
      <td className="position-sticky z-1 start-0">{index + 1}</td>

      <EditableCell fieldPath="transactionDate" value={rowValue.transactionDate} />
      <EditableCell fieldPath="receiptNumber" value={rowValue.receiptNumber} />
      <EditableCell fieldPath="accountNumber" value={rowValue.accountNumber} />
      <EditableCell fieldPath="receivedFrom" value={rowValue.receivedFrom} />
      <EditableCell fieldPath="village" value={rowValue.village} />

      {/* कुल रुपया जो मिला */}
      <EditableCell fieldPath="totalAmountReceived.cash" value={getNestedValue(rowValue, "totalAmountReceived.cash")} />
      <EditableCell fieldPath="totalAmountReceived.byTransfer" value={getNestedValue(rowValue, "totalAmountReceived.byTransfer")} />
      <EditableCell fieldPath="totalAmountReceived.shareFromMembers" value={getNestedValue(rowValue, "totalAmountReceived.shareFromMembers")} />
      <EditableCell fieldPath="totalAmountReceived.interestFromMembers" value={getNestedValue(rowValue, "totalAmountReceived.interestFromMembers")} />
      <EditableCell fieldPath="totalAmountReceived.interestFromOtherSources" value={getNestedValue(rowValue, "totalAmountReceived.interestFromOtherSources")} />

      {/* वापसी ऋण सदस्यों से */}
      <EditableCell fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers")} />
      <EditableCell fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers")} />
      <EditableCell fieldPath="loanRepaymentFromMembers.byTheCommittee.mediumTermLoan" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.mediumTermLoan")} />
      <EditableCell fieldPath="loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers")} />
      <EditableCell fieldPath="loanRepaymentFromMembers.byTheCommittee.outstandingLoan" value={getNestedValue(rowValue, "loanRepaymentFromMembers.byTheCommittee.outstandingLoan")} />

      {/* अमानत */}
      <EditableCell fieldPath="deposit.depositFromMembers.depositFromMembers" value={getNestedValue(rowValue, "deposit.depositFromMembers.depositFromMembers")} />
      <EditableCell fieldPath="deposit.depositFromMembers.depositFromNonMembers" value={getNestedValue(rowValue, "deposit.depositFromMembers.depositFromNonMembers")} />
      <EditableCell fieldPath="deposit.ruralSavingsCenter" value={getNestedValue(rowValue, "deposit.ruralSavingsCenter")} />
      <EditableCell fieldPath="deposit.toTheCommittee" value={getNestedValue(rowValue, "deposit.toTheCommittee")} />

      {/* ऋण जो सहकारी बैंक से मिला */}
      <EditableCell fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers")} />
      <EditableCell fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers")} />
      <EditableCell fieldPath="loanFromCooperativeBank.loanMediumTerm" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanMediumTerm")} />
      <EditableCell fieldPath="loanFromCooperativeBank.loanCashAndCarry" value={getNestedValue(rowValue, "loanFromCooperativeBank.loanCashAndCarry")} />

      {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
      <EditableCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses")} />
      <EditableCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.ccl" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.ccl")} />
      <EditableCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr")} />
      <EditableCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry")} />
      <EditableCell fieldPath="depositAndOtherFundsReturned.iffcoKribhco" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.iffcoKribhco")} />
      <EditableCell fieldPath="depositAndOtherFundsReturned.fromCommittees" value={getNestedValue(rowValue, "depositAndOtherFundsReturned.fromCommittees")} />

      {/* मूल्य जो माल विक्रय से मिला */}
      <EditableCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleFertilizer" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleFertilizer")} />
      <EditableCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty1" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty1")} />
      <EditableCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty2" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty2")} />
      <EditableCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty3" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty3")} />
      <EditableCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty4" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleOfGoods.saleEmpty4")} />
      <EditableCell fieldPath="amountFromSaleOfGoods.saleDeadStock" value={getNestedValue(rowValue, "amountFromSaleOfGoods.saleDeadStock")} />

      {/* अन्य धन जो सदस्यों से मिला */}
      <EditableCell fieldPath="otherFromMembers.otherAdmissionFee" value={getNestedValue(rowValue, "otherFromMembers.otherAdmissionFee")} />
      <EditableCell fieldPath="otherFromMembers.otherContribution" value={getNestedValue(rowValue, "otherFromMembers.otherContribution")} />
      <EditableCell fieldPath="otherFromMembers.otherBuilding" value={getNestedValue(rowValue, "otherFromMembers.otherBuilding")} />
      <EditableCell fieldPath="otherFromMembers.otherPenalty" value={getNestedValue(rowValue, "otherFromMembers.otherPenalty")} />
      <EditableCell fieldPath="otherFromMembers.otherMiscellaneous" value={getNestedValue(rowValue, "otherFromMembers.otherMiscellaneous")} />

      {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला */}
      <EditableCell fieldPath="otherFromBank" value={rowValue.otherFromBank} />

      {/* अन्य आमदनी */}
      <EditableCell fieldPath="otherIncome" value={rowValue.otherIncome} />

      <td>
        <button className="btn btn-primary me-2" onClick={() => console.log("Edit row", index)}>
          EDIT ROW
        </button>
        <button className="btn btn-danger" onClick={() => console.log("Delete row", index)}>
          DELETE
        </button>
      </td>
    </tr>
  );
};

export default CreditTableRow;
