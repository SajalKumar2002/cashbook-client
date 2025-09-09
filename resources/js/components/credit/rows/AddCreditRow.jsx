import React, { useRef } from "react";

const AddCreditRow = ({ onToggleRow, onSubmit }) => {
    const inputRef = useRef({});

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            setNewRow(false);
        }
    };

    const handleSave = () => {
        const values = {};
        Object.keys(inputRef.current).forEach((key) => {
            values[key] = inputRef.current[key].value;
        });
        console.log("Saving row:", values);
    };

    const AddRowCell = ({ autofocus, fieldPath, value }) => {
        return (
            <td>
                <input
                    className="form-control"
                    type="text"
                    defaultValue={value}
                    autoFocus={autofocus}
                    name={fieldPath}
                    onKeyDown={handleKeyDown}
                    ref={(el) => (inputRef.current[fieldPath] = el)}
                />
            </td>
        );
    };

    AddRowCell.defaultProps = {
        autofocus: false,
        value: "",
    };

    return (
        <tr className="new-row">
            <td>0</td>
            <AddRowCell
                fieldPath={"Col-1"}
                autofocus={true}
            />

            <AddRowCell fieldPath="transactionDate" />
            <AddRowCell fieldPath="receiptNumber" />
            <AddRowCell fieldPath="accountNumber" />
            <AddRowCell fieldPath="receivedFrom" />
            <AddRowCell fieldPath="village" />

            {/* कुल रुपया जो मिला */}
            <AddRowCell fieldPath="totalAmountReceived.cash" />
            <AddRowCell fieldPath="totalAmountReceived.byTransfer" />
            <AddRowCell fieldPath="totalAmountReceived.shareFromMembers" />
            <AddRowCell fieldPath="totalAmountReceived.interestFromMembers" />

            {/* वापसी ऋण सदस्यों से */}
            <AddRowCell fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers" />
            <AddRowCell fieldPath="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers" />
            <AddRowCell fieldPath="loanRepaymentFromMembers.byTheCommittee.mediumTermLoan" />
            <AddRowCell fieldPath="loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers" />
            <AddRowCell fieldPath="loanRepaymentFromMembers.byTheCommittee.outstandingLoan" />

            {/* अमानत */}
            <AddRowCell fieldPath="deposit.depositFromMembers.depositFromMembers" />
            <AddRowCell fieldPath="deposit.depositFromMembers.depositFromNonMembers" />
            <AddRowCell fieldPath="deposit.ruralSavingsCenter" />
            <AddRowCell fieldPath="deposit.toTheCommittee" />

            {/* ऋण जो सहकारी बैंक से मिला */}
            <AddRowCell fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers" />
            <AddRowCell fieldPath="loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers" />
            <AddRowCell fieldPath="loanFromCooperativeBank.loanMediumTerm" />
            <AddRowCell fieldPath="loanFromCooperativeBank.loanCashAndCarry" />

            {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
            <AddRowCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses" />
            <AddRowCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.ccl" />
            <AddRowCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr" />
            <AddRowCell fieldPath="depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry" />
            <AddRowCell fieldPath="depositAndOtherFundsReturned.iffcoKribhco" />
            <AddRowCell fieldPath="depositAndOtherFundsReturned.fromCommittees" />

            {/* मूल्य जो माल विक्रय से मिला */}
            <AddRowCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleFertilizer" />
            <AddRowCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty1" />
            <AddRowCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty2" />
            <AddRowCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty3" />
            <AddRowCell fieldPath="amountFromSaleOfGoods.saleOfGoods.saleEmpty4" />
            <AddRowCell fieldPath="amountFromSaleOfGoods.saleDeadStock" />

            {/* अन्य धन जो सदस्यों से मिला */}
            <AddRowCell fieldPath="otherFromMembers.otherAdmissionFee" />
            <AddRowCell fieldPath="otherFromMembers.otherContribution" />
            <AddRowCell fieldPath="otherFromMembers.otherBuilding" />
            <AddRowCell fieldPath="otherFromMembers.otherPenalty" />
            <AddRowCell fieldPath="otherFromMembers.otherMiscellaneous" />

            {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला */}
            <AddRowCell fieldPath="otherFromBank" />

            {/* अन्य आमदनी */}
            <AddRowCell fieldPath="otherIncome" />

            <td>
                <button
                    onClick={handleSave}
                    className="btn btn-success"
                    type="button">
                    Save
                </button>
            </td>
        </tr>
    );
};

export default AddCreditRow;
