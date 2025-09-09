import Data from "@/api/CreditTableRow.json";

import AddCreditRow from "@/components/credit/rows/AddCreditRow";
import CreditTableRow from "@/components/credit/rows/CreditTableRow";

const CreditTableBody = ({ newRow, onToggleRow }) => {
    // Fetch data

    return (
        <tbody className="text-center align-middle table-light ">
            {newRow && <AddCreditRow onToggleRow={onToggleRow} />}

            {Data.map((record, index) => (
                <CreditTableRow
                    key={index}
                    index={index}
                    data={record}
                />
            ))}
        </tbody>
    );
};
export default CreditTableBody;
