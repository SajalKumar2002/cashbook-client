import React, { useEffect, useState } from "react";

const CreditTableRow = ({ data, index }) => {
    const [rowValue] = useState(data);
    const [editRow, setEditRow] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (editRow && !event.target.closest(".editable-row")) {
                setEditRow(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setEditRow(false);
            }
        };

        if (editRow) {
            document.addEventListener("mousedown", handleClickOutside);
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [editRow]);

    const handleEditRow = (index) => {
        if (confirm("Do you want to Edit the row?")) {
            setEditRow(index);
        }
    };

    if (editRow && editRow === index) {
        return (
            <tr key={index} className="editable-row">
                <td className="position-sticky z-1 start-0">{index + 1}</td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.transactionDate}
                        placeholder="transactionDate"
                        autoFocus
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.receiptNumber}
                        placeholder="receiptNumber"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.accountNumber}
                        placeholder="accountNumber"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.receivedFrom}
                        placeholder="receivedFrom"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.village}
                        placeholder="village"
                    />
                </td>
                {/* कुल रुपया जो मिला */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.totalAmountReceived?.cash}
                        name="totalAmountReceived.cash"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.totalAmountReceived?.byTransfer}
                        name="totalAmountReceived.byTransfer"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.totalAmountReceived?.shareFromMembers}
                        name="totalAmountReceived.shareFromMembers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.totalAmountReceived?.interestFromMembers
                        }
                        name="totalAmountReceived.interestFromMembers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.totalAmountReceived
                                ?.interestFromOtherSources
                        }
                        name="totalAmountReceived.interestFromOtherSources"
                    />
                </td>
                {/* वापसी ऋण सदस्यों से	 */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanRepaymentFromMembers?.byTheCommittee
                                ?.shortTermLoan?.shortTermLargeFarmers
                        }
                        name="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermLargeFarmers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanRepaymentFromMembers?.byTheCommittee
                                ?.shortTermLoan?.shortTermSmallFarmers
                        }
                        name="loanRepaymentFromMembers.byTheCommittee.shortTermLoan.shortTermSmallFarmers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanRepaymentFromMembers?.byTheCommittee
                                ?.mediumTermLoan
                        }
                        name="loanRepaymentFromMembers.byTheCommittee.mediumTermLoan"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanRepaymentFromMembers?.byTheCommittee
                                ?.fromConsumerMembers
                        }
                        name="loanRepaymentFromMembers.byTheCommittee.fromConsumerMembers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanRepaymentFromMembers?.byTheCommittee
                                ?.outstandingLoan
                        }
                        name="loanRepaymentFromMembers.byTheCommittee.outstandingLoan"
                    />
                </td>
                {/* अमानत */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.deposit?.depositFromMembers
                                .depositFromMembers
                        }
                        name="deposit.depositFromMembers.depositFromMembers}"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.deposit?.depositFromMembers
                                .depositFromNonMembers
                        }
                        name="deposit.depositFromMembers.depositFromNonMembers}"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.deposit?.ruralSavingsCenter}
                        name="deposit.ruralSavingsCenter}"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.deposit?.toTheCommittee}
                        name="deposit.toTheCommittee"
                    />
                </td>
                {/* ऋण जो सहकारी बैंक से मिला */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanFromCooperativeBank?.loanShortTerm
                                ?.loanShortTermLargeFarmers
                        }
                        name="loanFromCooperativeBank.loanShortTerm.loanShortTermLargeFarmers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanFromCooperativeBank?.loanShortTerm
                                ?.loanShortTermSmallFarmers
                        }
                        name="loanFromCooperativeBank.loanShortTerm.loanShortTermSmallFarmers"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.loanFromCooperativeBank?.loanMediumTerm}
                        name="loanFromCooperativeBank.loanMediumTerm"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.loanFromCooperativeBank?.loanCashAndCarry
                        }
                        name="loanFromCooperativeBank.loanCashAndCarry"
                    />
                </td>
                {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.depositAndOtherFundsReturned
                                ?.toCooperativeBank?.managerialExpenses
                        }
                        name="depositAndOtherFundsReturned.toCooperativeBank.managerialExpenses"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.depositAndOtherFundsReturned
                                ?.toCooperativeBank?.ccl
                        }
                        name="depositAndOtherFundsReturned.toCooperativeBank.ccl"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.depositAndOtherFundsReturned
                                ?.toCooperativeBank?.fertilizerCcr
                        }
                        name="depositAndOtherFundsReturned.toCooperativeBank.fertilizerCcr"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.depositAndOtherFundsReturned
                                ?.toCooperativeBank?.returnedCashAndCarry
                        }
                        name="depositAndOtherFundsReturned.toCooperativeBank.returnedCashAndCarry"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.depositAndOtherFundsReturned?.iffcoKribhco
                        }
                        name="depositAndOtherFundsReturned.iffcoKribhco"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.depositAndOtherFundsReturned
                                ?.fromCommittees
                        }
                        name="depositAndOtherFundsReturned.fromCommittees"
                    />
                </td>
                {/* मूल्य जो माल विक्रय से मिला */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.amountFromSaleOfGoods?.saleOfGoods
                                ?.saleFertilizer
                        }
                        name="amountFromSaleOfGoods.saleOfGoods.saleFertilizer"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.amountFromSaleOfGoods?.saleOfGoods
                                ?.saleEmpty1
                        }
                        name="amountFromSaleOfGoods.saleOfGoods.saleEmpty1"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.amountFromSaleOfGoods?.saleOfGoods
                                ?.saleEmpty2
                        }
                        name="amountFromSaleOfGoods.saleOfGoods.saleEmpty2"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.amountFromSaleOfGoods?.saleOfGoods
                                ?.saleEmpty3
                        }
                        name="amountFromSaleOfGoods.saleOfGoods.saleEmpty3"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={
                            rowValue.amountFromSaleOfGoods?.saleOfGoods
                                ?.saleEmpty4
                        }
                        name="amountFromSaleOfGoods.saleOfGoods.saleEmpty4"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.amountFromSaleOfGoods?.saleDeadStock}
                        name="amountFromSaleOfGoods.saleDeadStock"
                    />
                </td>
                {/* अन्य धन जो सदस्यों से मिला */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherFromMembers?.otherAdmissionFee}
                        name="otherFromMembers.otherAdmissionFee"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherFromMembers?.otherContribution}
                        name="otherFromMembers.otherContribution"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherFromMembers?.otherBuilding}
                        name="otherFromMembers.otherBuilding"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherFromMembers?.otherPenalty}
                        name="otherFromMembers.otherPenalty"
                    />
                </td>
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherFromMembers?.otherMiscellaneous}
                        name="otherFromMembers.otherMiscellaneous"
                    />
                </td>
                {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला  */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherFromBank}
                        name="otherFromBank"
                    />
                </td>
                {/* अन्य आमदनी */}
                <td>
                    <input
                        onChange={() => console.log("Value Changed")}
                        className="form-control"
                        value={rowValue.otherIncome}
                        name="otherIncome"
                    />
                </td>
                <td>
                    <button
                        className="btn btn-success"
                        onClick={() => setEditRow(null)}
                    >
                        SAVE
                    </button>
                </td>
            </tr>
        );
    }

    const EditTableCell = ({ value }) => {
        return <td>{value}</td>;
    };

    return (
        <tr key={index}>
            <td className="position-sticky z-1 start-0">{index + 1}</td>
            <EditTableCell value={rowValue.transactionDate} />
            <td>{rowValue.receiptNumber}</td>
            <td>{rowValue.accountNumber}</td>
            <td>{rowValue.receivedFrom}</td>
            <td>{rowValue.village}</td>
            {/* कुल रुपया जो मिला */}
            <td>{rowValue.totalAmountReceived?.cash}</td>
            <td>{rowValue.totalAmountReceived?.byTransfer}</td>
            <td>{rowValue.totalAmountReceived?.shareFromMembers}</td>
            <td>{rowValue.totalAmountReceived?.interestFromMembers}</td>
            <td>{rowValue.totalAmountReceived?.interestFromOtherSources}</td>
            {/* वापसी ऋण सदस्यों से	 */}
            <td>
                {
                    rowValue.loanRepaymentFromMembers?.byTheCommittee
                        ?.shortTermLoan?.shortTermLargeFarmers
                }
            </td>
            <td>
                {
                    rowValue.loanRepaymentFromMembers?.byTheCommittee
                        ?.shortTermLoan?.shortTermSmallFarmers
                }
            </td>
            <td>
                {
                    rowValue.loanRepaymentFromMembers?.byTheCommittee
                        ?.mediumTermLoan
                }
            </td>
            <td>
                {
                    rowValue.loanRepaymentFromMembers?.byTheCommittee
                        ?.fromConsumerMembers
                }
            </td>
            <td>
                {
                    rowValue.loanRepaymentFromMembers?.byTheCommittee
                        ?.outstandingLoan
                }
            </td>
            {/* अमानत */}
            <td>{rowValue.deposit?.depositFromMembers.depositFromMembers}</td>
            <td>
                {rowValue.deposit?.depositFromMembers.depositFromNonMembers}
            </td>
            <td>{rowValue.deposit?.ruralSavingsCenter}</td>
            <td>{rowValue.deposit?.toTheCommittee}</td>
            {/* ऋण जो सहकारी बैंक से मिला */}
            <td>
                {
                    rowValue.loanFromCooperativeBank?.loanShortTerm
                        ?.loanShortTermLargeFarmers
                }
            </td>
            <td>
                {
                    rowValue.loanFromCooperativeBank?.loanShortTerm
                        ?.loanShortTermSmallFarmers
                }
            </td>
            <td>{rowValue.loanFromCooperativeBank?.loanMediumTerm}</td>
            <td>{rowValue.loanFromCooperativeBank?.loanCashAndCarry}</td>
            {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
            <td>
                {
                    rowValue.depositAndOtherFundsReturned?.toCooperativeBank
                        ?.managerialExpenses
                }
            </td>
            <td>
                {rowValue.depositAndOtherFundsReturned?.toCooperativeBank?.ccl}
            </td>
            <td>
                {
                    rowValue.depositAndOtherFundsReturned?.toCooperativeBank
                        ?.fertilizerCcr
                }
            </td>
            <td>
                {
                    rowValue.depositAndOtherFundsReturned?.toCooperativeBank
                        ?.returnedCashAndCarry
                }
            </td>
            <td>{rowValue.depositAndOtherFundsReturned?.iffcoKribhco}</td>
            <td>{rowValue.depositAndOtherFundsReturned?.fromCommittees}</td>
            {/* मूल्य जो माल विक्रय से मिला */}
            <td>
                {rowValue.amountFromSaleOfGoods?.saleOfGoods?.saleFertilizer}
            </td>
            <td>{rowValue.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty1}</td>
            <td>{rowValue.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty2}</td>
            <td>{rowValue.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty3}</td>
            <td>{rowValue.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty4}</td>
            <td>{rowValue.amountFromSaleOfGoods?.saleDeadStock}</td>
            {/* अन्य धन जो सदस्यों से मिला */}
            <td>{rowValue.otherFromMembers?.otherAdmissionFee}</td>
            <td>{rowValue.otherFromMembers?.otherContribution}</td>
            <td>{rowValue.otherFromMembers?.otherBuilding}</td>
            <td>{rowValue.otherFromMembers?.otherPenalty}</td>
            <td>{rowValue.otherFromMembers?.otherMiscellaneous}</td>
            {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला  */}
            <td>{rowValue.otherFromBank}</td>
            {/* अन्य आमदनी */}
            <td>{rowValue.otherIncome}</td>
            <td>
                <button
                    className="btn btn-primary me-1"
                    onClick={() => handleEditRow(index)}
                >
                    EDIT
                </button>
                <button className="btn btn-danger ms-1">DELETE</button>
            </td>
        </tr>
    );
};

export default CreditTableRow;
