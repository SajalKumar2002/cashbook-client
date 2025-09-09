import React, { useState } from "react";

const EditableRow = ({ index, record, newRow, setNewRow }) => {
    const [isEditing, setIsEditing] = useState();

    const handleEditMode = ({ index }) => {
        if (confirm("Do you want to edit the entire row?")) {
            setIsEditing(index);
        }
    };

    const EditingCell = ({ value, fieldPath, id }) => {
        const [isEditingCell, setIsEditingCell] = useState("");

        if (isEditingCell === fieldPath) {
            return (
                <td className="editable-cell">
                    <input value={newRow ? "" : value} onChange={() => console.log("Value Changed")} className="form-control" />
                </td>
            );
        }

        return <td onDoubleClick={() => setIsEditingCell(fieldPath)}>{value}</td>;
    };

    return (
        <tr className="editable-row">
            <th className="position-sticky z-1 start-0">{index + 1}</th>
            <EditingCell id={index} value={newRow ? "" : record.transactionDate} fieldPath="transactionDate" />
            <EditingCell id={index} value={newRow ? "" : record.receiptNumber} fieldPath="receiptNumber" />
            <EditingCell id={index} value={newRow ? "" : record.accountNumber} fieldPath="accountNumber" />
            <EditingCell id={index} value={newRow ? "" : record.receivedFrom} fieldPath="receivedFrom" />
            <EditingCell id={index} value={newRow ? "" : record.village} fieldPath="village" />
            {/* कुल रुपया जो मिला */}
            <EditingCell id={index} value={newRow ? "" : record.totalAmountReceived?.cash} fieldPath="totalAmountReceived.cash" />
            <EditingCell id={index} value={newRow ? "" : record.totalAmountReceived?.byTransfer} fieldPath="totalAmountReceived.byTransfer" />
            <EditingCell id={index} value={newRow ? "" : record.totalAmountReceived?.shareFromMembers} fieldPath="totalAmountReceived.shareFromMembers" />
            <EditingCell id={index} value={newRow ? "" : record.totalAmountReceived?.interestFromMembers} fieldPath="totalAmountReceived.interestFromMembers" />
            <EditingCell id={index} value={newRow ? "" : record.totalAmountReceived?.interestFromOtherSources} fieldPath="totalAmountReceived.interestFromOtherSources" />
            {/* वापसी ऋण सदस्यों से	 */}
            <EditingCell id={index} value={newRow ? "" : record.loanRepaymentFromMembers?.byTheCommittee?.shortTermLoan?.shortTermLargeFarmers} fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers" />
            <EditingCell id={index} value={newRow ? "" : record.loanRepaymentFromMembers?.byTheCommittee?.shortTermLoan?.shortTermSmallFarmers} fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers" />
            <EditingCell id={index} value={newRow ? "" : record.loanRepaymentFromMembers?.byTheCommittee?.mediumTermLoan} fieldPath="loanRepaymentFromMembers.byTheCommittee.mediumTermLoan" />
            <EditingCell id={index} value={newRow ? "" : record.loanRepaymentFromMembers?.byTheCommittee?.fromConsumerMembers} fieldPath="loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers" />
            <EditingCell id={index} value={newRow ? "" : record.loanRepaymentFromMembers?.byTheCommittee?.outstandingLoan} fieldPath="loanRepaymentFromMembers.byTheCommittee.outstandingLoan" />
            {/* अमानत */}
            <EditingCell id={index} value={newRow ? "" : record.deposit?.depositFromMembers.depositFromMembers} fieldPath="deposit.depositFromMembers.depositFromMembers" />
            <EditingCell id={index} value={newRow ? "" : record.deposit?.depositFromMembers.depositFromNonMembers} fieldPath="deposit.depositFromMembers.depositFromNonMembers" />
            <EditingCell id={index} value={newRow ? "" : record.deposit?.ruralSavingsCenter} fieldPath="deposit.ruralSavingsCenter" />
            <EditingCell id={index} value={newRow ? "" : record.deposit?.toTheCommittee} fieldPath="deposit.toTheCommittee" />
            {/* ऋण जो सहकारी बैंक से मिला */}
            <EditingCell id={index} value={newRow ? "" : record.loanFromCooperativeBank?.loanShortTerm?.loanShortTermLargeFarmers} fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers" />
            <EditingCell id={index} value={newRow ? "" : record.loanFromCooperativeBank?.loanShortTerm?.loanShortTermSmallFarmers} fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers" />
            <EditingCell id={index} value={newRow ? "" : record.loanFromCooperativeBank?.loanMediumTerm} fieldPath="loanFromCooperativeBank.loanMediumTerm" />
            <EditingCell id={index} value={newRow ? "" : record.loanFromCooperativeBank?.loanCashAndCarry} fieldPath="loanFromCooperativeBank.loanCashAndCarry" />
            {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
            <EditingCell id={index} value={newRow ? "" : record.depositAndOtherFundsReturned?.toCooperativeBank?.managerialExpenses} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses" />
            <EditingCell id={index} value={newRow ? "" : record.depositAndOtherFundsReturned?.toCooperativeBank?.ccl} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.ccl" />
            <EditingCell id={index} value={newRow ? "" : record.depositAndOtherFundsReturned?.toCooperativeBank?.fertilizerCcr} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr" />
            <EditingCell id={index} value={newRow ? "" : record.depositAndOtherFundsReturned?.toCooperativeBank?.returnedCashAndCarry} fieldPath="depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry" />
            <EditingCell id={index} value={newRow ? "" : record.depositAndOtherFundsReturned?.iffcoKribhco} fieldPath="depositAndOtherFundsReturned.iffcoKribhco" />
            <EditingCell id={index} value={newRow ? "" : record.depositAndOtherFundsReturned?.fromCommittees} fieldPath="depositAndOtherFundsReturned.fromCommittees" />
            {/* मूल्य जो माल विक्रय से मिला */}
            <EditingCell id={index} value={newRow ? "" : record.amountFromSaleOfGoods?.saleOfGoods?.saleFertilizer} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleFertilizer" />
            <EditingCell id={index} value={newRow ? "" : record.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty1} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty1" />
            <EditingCell id={index} value={newRow ? "" : record.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty2} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty2" />
            <EditingCell id={index} value={newRow ? "" : record.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty3} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty3" />
            <EditingCell id={index} value={newRow ? "" : record.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty4} fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty4" />
            <EditingCell id={index} value={newRow ? "" : record.amountFromSaleOfGoods?.saleDeadStock} fieldPath="amountFromSaleOfGoods.saleDeadStock" />
            {/* अन्य धन जो सदस्यों से मिला */}
            <EditingCell id={index} value={newRow ? "" : record.otherFromMembers?.otherAdmissionFee} fieldPath="otherFromMembers.otherAdmissionFee" />
            <EditingCell id={index} value={newRow ? "" : record.otherFromMembers?.otherContribution} fieldPath="otherFromMembers.otherContribution" />
            <EditingCell id={index} value={newRow ? "" : record.otherFromMembers?.otherBuilding} fieldPath="otherFromMembers.otherBuilding" />
            <EditingCell id={index} value={newRow ? "" : record.otherFromMembers?.otherPenalty} fieldPath="otherFromMembers.otherPenalty" />
            <EditingCell id={index} value={newRow ? "" : record.otherFromMembers?.otherMiscellaneous} fieldPath="otherFromMembers.otherMiscellaneous" />
            {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला  */}
            <EditingCell id={index} value={newRow ? "" : record.otherFromBank} fieldPath="otherFromBank" />
            {/* अन्य आमदनी */}
            <EditingCell id={index} value={newRow ? "" : record.otherIncome} fieldPath="otherIncome" />
            <td>
                <button className="btn btn-primary me-1" onClick={() => handleEditMode(index)}>
                    EDIT
                </button>
            </td>
        </tr>
    );
};

export default EditableRow;
