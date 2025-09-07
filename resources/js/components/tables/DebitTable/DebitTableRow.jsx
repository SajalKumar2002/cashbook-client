import React from "react";

const DebitTableRow = ({ data, index }) => {
    return (
        <tr key={index}>
            <td className="position-sticky z-1 start-0">{index + 1}</td>
            <td>{data.transactionDate}</td>
            <td>{data.receiptNumber}</td>
            <td>{data.accountNumber}</td>
            <td>{data.receivedFrom}</td>
            <td>{data.village}</td>
            {/* कुल रुपया जो मिला */}
            <td>{data.totalAmountReceived?.cash}</td>
            <td>{data.totalAmountReceived?.byTransfer}</td>
            <td>{data.totalAmountReceived?.shareFromMembers}</td>
            <td>{data.totalAmountReceived?.interestFromMembers}</td>
            <td>{data.totalAmountReceived?.interestFromOtherSources}</td>
            {/* वापसी ऋण सदस्यों से	 */}
            <td>{data.loanRepaymentFromMembers?.byTheCommittee?.shortTermLoan?.shortTermLargeFarmers}</td>
            <td>{data.loanRepaymentFromMembers?.byTheCommittee?.shortTermLoan?.shortTermSmallFarmers}</td>
            <td>{data.loanRepaymentFromMembers?.byTheCommittee?.mediumTermLoan}</td>
            <td>{data.loanRepaymentFromMembers?.byTheCommittee?.fromConsumerMembers}</td>
            <td>{data.loanRepaymentFromMembers?.byTheCommittee?.outstandingLoan}</td>
            {/* अमानत */}
            <td>{data.deposit?.depositFromMembers.depositFromMembers}</td>
            <td>{data.deposit?.depositFromMembers.depositFromNonMembers}</td>
            <td>{data.deposit?.ruralSavingsCenter}</td>
            <td>{data.deposit?.toTheCommittee}</td>
            {/* ऋण जो सहकारी बैंक से मिला */}
            <td>{data.loanFromCooperativeBank?.loanShortTerm?.loanShortTermLargeFarmers}</td>
            <td>{data.loanFromCooperativeBank?.loanShortTerm?.loanShortTermSmallFarmers}</td>
            <td>{data.loanFromCooperativeBank?.loanMediumTerm}</td>
            <td>{data.loanFromCooperativeBank?.loanCashAndCarry}</td>
            {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
            <td>{data.depositAndOtherFundsReturned?.toCooperativeBank?.managerialExpenses}</td>
            <td>{data.depositAndOtherFundsReturned?.toCooperativeBank?.ccl}</td>
            <td>{data.depositAndOtherFundsReturned?.toCooperativeBank?.fertilizerCcr}</td>
            <td>{data.depositAndOtherFundsReturned?.toCooperativeBank?.returnedCashAndCarry}</td>
            <td>{data.depositAndOtherFundsReturned?.iffcoKribhco}</td>
            <td>{data.depositAndOtherFundsReturned?.fromCommittees}</td>
            {/* मूल्य जो माल विक्रय से मिला */}
            <td>{data.amountFromSaleOfGoods?.saleOfGoods?.saleFertilizer}</td>
            <td>{data.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty1}</td>
            <td>{data.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty2}</td>
            <td>{data.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty3}</td>
            <td>{data.amountFromSaleOfGoods?.saleOfGoods?.saleEmpty4}</td>
            <td>{data.amountFromSaleOfGoods?.saleDeadStock}</td>
            {/* अन्य धन जो सदस्यों से मिला */}
            <td>{data.otherFromMembers?.otherAdmissionFee}</td>
            <td>{data.otherFromMembers?.otherContribution}</td>
            <td>{data.otherFromMembers?.otherBuilding}</td>
            <td>{data.otherFromMembers?.otherPenalty}</td>
            <td>{data.otherFromMembers?.otherMiscellaneous}</td>
            {/*अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला  */}
            <td>{data.otherFromBank}</td>
            {/* अन्य आमदनी */}
            <td>{data.otherIncome}</td>
        </tr>
    );
};

export default DebitTableRow;
