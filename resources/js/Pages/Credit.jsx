import { useState } from "react";

import AppLayout from "@/Layouts/AppLayout";
import AddNewRow from "@/components/tables/CreditTable/AddNewRow";
import CreditTableRow from "@/components/tables/CreditTable/CreditTableRow";

import Data from "@/api/CreditTableRow.json"

const Credit = () => {
    const [addRow, setAddRow] = useState(false);

    return (
        <AppLayout>
            <div className="position-relative">
                <button
                    className="btn position-fixed add-row-btn me-4"
                    onClick={() => setAddRow((prev) => !prev)}
                >
                    <img src="/AddCircle-Bold-44px.svg" alt="Add" />
                </button>
                <table className="table table-bordered table-responsive table-hover text-nowrap mb-0">
                    <thead className="table-secondary text-center align-middle sticky-top">
                        <tr>
                            <th
                                rowSpan="4"
                                className="position-sticky start-0 text-wrap"
                            >
                                क्र० सं०
                            </th>
                            <th rowSpan="4">लेन देन का दिनांक</th>
                            <th rowSpan="4">रसीद संख्या</th>
                            <th rowSpan="4">खाता संख्या</th>
                            <th rowSpan="4">किससे मिला</th>
                            <th rowSpan="4">ग्राम</th>
                            <th colSpan="5">कुल रुपया जो मिला</th>
                            <th colSpan="5">वापसी ऋण सदस्यों से</th>
                            <th colSpan="4" rowSpan="2">
                                अमानत
                            </th>
                            <th colSpan="4">ऋण जो सहकारी बैंक से मिला</th>
                            <th colSpan="6">
                                अमानत व दिगर लगाया हुआ धन जो वापस मिला
                            </th>
                            <th colSpan="6">मूल्य जो माल विक्रय से मिला</th>
                            <th colSpan="5">अन्य धन जो सदस्यों से मिला</th>
                            <th rowSpan="4">
                                अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला
                            </th>
                            <th rowSpan="4">अन्य आमदनी</th>
                            <th rowSpan="4">Actions</th>
                        </tr>
                        <tr>
                            <th rowSpan="3">नगद</th>
                            <th rowSpan="3">ट्रांसफर द्वारा</th>
                            <th rowSpan="3">हिस्सा सदस्यों से</th>
                            <th rowSpan="3">सूद सदस्यों से</th>
                            <th rowSpan="3">सूद दूसरे जरिये से</th>
                            <th colSpan="5">समिति द्वारा</th>
                            <th colSpan="2">अल्पकालीन</th>
                            <th rowSpan="3">मध्यकालीन ऋण</th>
                            <th rowSpan="3">कैश एण्ड केरी</th>
                            <th colSpan="4">को. आपरेटिव बैंक में</th>
                            <th rowSpan="3">इफको/कृभको</th>
                            <th rowSpan="3">समितियों से</th>
                            <th colSpan="5">बिक्री की वस्तु से</th>
                            <th rowSpan="3">डैड स्टॉक</th>
                            <th rowSpan="3">फीस दाखला</th>
                            <th rowSpan="3">चन्दा</th>
                            <th rowSpan="3">इमारत</th>
                            <th rowSpan="3">तावान</th>
                            <th rowSpan="3">अन्य</th>
                        </tr>
                        <tr>
                            <th colSpan="2">अल्पकालीन</th>
                            <th rowSpan="2">मध्यकालीन ऋण</th>
                            <th rowSpan="2">उपभोग सदस्यों से</th>
                            <th rowSpan="2">बकाया ऋण</th>
                            <th colSpan="2">सदस्यों से</th>
                            <th rowSpan="2">ग्रामीण बचत केन्द्र</th>
                            <th rowSpan="2">समिति को</th>
                            <th rowSpan="2">बड़े कृषक</th>
                            <th rowSpan="2">छोटे कृषक</th>
                            <th rowSpan="2">प्रबंधकीय व्यय</th>
                            <th rowSpan="2">सी०सी०एल० C.C.L.</th>
                            <th rowSpan="2">खाद CCR</th>
                            <th rowSpan="2">कैश एण्ड केरी</th>
                            <th rowSpan="2">खाद</th>
                            <th rowSpan="2"></th>
                            <th rowSpan="2"></th>
                            <th rowSpan="2"></th>
                            <th rowSpan="2"></th>
                        </tr>
                        <tr>
                            <th>बड़े कृषक</th>
                            <th>छोटे कृषक</th>
                            <th>सदस्यों से</th>
                            <th>गैर सदस्यों से</th>
                        </tr>
                    </thead>
                    <tbody className="text-center align-middle ">
                        {addRow ? <AddNewRow /> : null}
                        {Data.map((data, index) => (
                            <CreditTableRow
                                data={data}
                                index={index}
                                key={index}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
};

export default Credit;
