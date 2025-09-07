import Data from "@/api/CreditTableRow.json";

import EditableRow from "@/components/layout/CreditTable/EditableRow";
import CreditTableRow from "@/components/layout/CreditTable/CreditTableRow";

const CreditTableBody = () => {
    // Fetch data

    return (
        <tbody className="text-center align-middle table-light ">
            {Data.map((record, index) => (
                <CreditTableRow key={index} index={index} data={record} />
            ))}
        </tbody>
    );
};
export default CreditTableBody;
