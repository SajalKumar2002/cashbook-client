import { useState } from "react";
import { Form, Head } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import TableBody from "@/components/Income/TableBody";
import { Filter as FilterIcon, ChevronDown, ChevronUp, Plus, X } from "lucide-react";

const IncomePage = () => {
    const [newRow, setNewRow] = useState(false);
    const [showFilter, setShowFilter] = useState(false);

    const toggleFilter = () => {
        setShowFilter(!showFilter);
    };

    const handleAddRow = () => {
        setNewRow((prev) => !prev);
    };

    const handleApplyFilter = (filterData) => {
        console.log("Filter applied:", filterData);
        // Here you would typically fetch filtered data
    };

    return (
        <AppLayout>
            <Head title="Income Records" />
            <div className="container-fluid d-flex flex-column h-100">
                {/* Fixed header section */}
                <div className="position-sticky bg-white py-2" style={{ top: "64px", zIndex: 900 }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold text-secondary">
                            <span className="border-bottom border-2 border-primary pb-1">Income Records</span>
                        </h5>
                        <div className="d-flex gap-2">
                            <button className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" onClick={toggleFilter}>
                                <FilterIcon size={16} />
                                <span>Filter</span>
                                {showFilter ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                            <button className="btn btn-sm btn-primary d-flex align-items-center gap-1" onClick={handleAddRow}>
                                {newRow ? <X size={16} /> : <Plus size={16} />}
                                <span>{newRow ? "Cancel" : "Add New"}</span>
                            </button>
                        </div>
                    </div>

                    {/* Filter panel */}
                    {showFilter && (
                        <div className="filter-container bg-light p-2 mt-2 border rounded shadow-sm">
                            <div className="row g-2 align-items-end">
                                <div className="col-md-4">
                                    <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-white">From</span>
                                        <input type="date" className="form-control form-control-sm" placeholder="Start Date" />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="input-group input-group-sm">
                                        <span className="input-group-text bg-white">To</span>
                                        <input type="date" className="form-control form-control-sm" placeholder="End Date" />
                                    </div>
                                </div>
                                <div className="col-md-4 d-flex gap-1">
                                    <button className="btn btn-sm btn-primary d-flex align-items-center gap-1 flex-grow-1" onClick={() => handleApplyFilter({})}>
                                        <FilterIcon size={14} />
                                        <span>Apply</span>
                                    </button>
                                    <button className="btn btn-sm btn-outline-secondary d-flex align-items-center" title="Clear filters">
                                        <X size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Scrollable table container */}
                <div className="flex-grow-1 overflow-auto">
                    <Form>
                        <table className="table table-sm table-secondary table-bordered table-striped table-hover text-nowrap mb-0">
                            <thead className="table-secondary text-center align-middle sticky-top">
                                {/* Level 1 */}
                                <tr className="fs-7">
                                    {/* Simple columns with direct JSX for multi-line text */}
                                    <th className="p-0 position-sticky z-1 start-0 bg-secondary text-white" rowSpan={"4"}>
                                        क्र०
                                        <br />
                                        सं०
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        लेन देन का दिनांक
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        रसीद संख्या
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        खाता संख्या
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        किससे मिला
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        ग्राम
                                    </th>

                                    {/* Group headers */}
                                    <th className="py-1 px-2" colSpan={"5"}>
                                        कुल रुपया जो मिला
                                    </th>
                                    <th className="py-1 px-2" colSpan={"5"}>
                                        वापसी ऋण सदस्यों से
                                    </th>
                                    <th className="py-1 px-2" colSpan={"4"} rowSpan={"2"}>
                                        अमानत
                                    </th>
                                    <th className="py-1 px-2" colSpan={"4"}>
                                        ऋण जो सहकारी बैंक से मिला
                                    </th>
                                    <th className="py-1 px-2" colSpan={"6"}>
                                        अमानत व दिगर लगाया हुआ धन जो वापस मिला
                                    </th>
                                    <th className="py-1 px-2" colSpan={"6"}>
                                        मूल्य जो माल विक्रय से मिला
                                    </th>
                                    <th className="py-1 px-2" colSpan={"4"}>
                                        अन्य धन जो सदस्यों से मिला
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा मिला
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        अन्य आमदनी
                                    </th>
                                    <th className="py-1 px-2" rowSpan={"4"}>
                                        Actions
                                    </th>
                                </tr>
                                {/* Level 2 */}
                                <tr className="fs-7">
                                    {/* कुल रुपया जो मिला */}
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        नगद
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        ट्रांसफर द्वारा
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        हिस्सा सदस्यों से
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        सूद सदस्यों से
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        सूद दूसरे जरिये से
                                    </th>
                                    <th colSpan={"5"} className="py-1 px-2">
                                        समिति द्वारा
                                    </th>
                                    <th colSpan={"2"} className="py-1 px-2">
                                        अल्पकालीन
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        मध्यकालीन ऋण
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        कैश एण्ड कैरी
                                    </th>
                                    <th colSpan={"4"} className="py-1 px-2">
                                        को-आपरेटिव बैंक में
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        इफको/ कृभको
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        समितियों से
                                    </th>
                                    <th colSpan={"5"} className="py-1 px-2">
                                        बिक्री की वस्तु से
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        डैड स्टॉक
                                    </th>

                                    {/* अन्य धन जो सदस्यों से मिला */}
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        फीस दाखला
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        चन्दा इमारत
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        तावान
                                    </th>
                                    <th rowSpan={"3"} className="py-1 px-2">
                                        अन्य
                                    </th>
                                </tr>
                                {/* Level 3 */}
                                <tr className="fs-7">
                                    <th colSpan={"2"} className="py-1 px-2">
                                        अल्पकालीन
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        मध्यकालीन ऋण
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        उपभोग सदस्यों से
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        बकाया ऋण
                                    </th>
                                    {/* अमानत */}
                                    <th colSpan={"2"} className="py-1 px-2">
                                        सदस्यों से
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        ग्रामीण बचत केन्द्र
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        समिति को
                                    </th>

                                    {/* ऋण जो सहकारी बैंक से मिला */}
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        बड़े कृषक
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        छोटे कृषक
                                    </th>
                                    {/* अमानत व दिगर लगाया हुआ धन जो वापस मिला */}
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        प्रबंधकीय व्यय
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        सी०सी०एल० C.C.L.
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        खाद CCR
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        कैश एण्ड केरी
                                    </th>
                                    {/* मूल्य जो माल विक्रय से मिला */}
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        खाद
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        Empty 1
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        Empty 2
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        Empty 3
                                    </th>
                                    <th rowSpan={"2"} className="py-1 px-2">
                                        Empty 4
                                    </th>
                                </tr>
                                {/* Level 4 */}
                                <tr className="fs-7">
                                    <th className="py-1 px-2">बड़े कृषक</th>
                                    <th className="py-1 px-2">छोटे कृषक</th>
                                    <th className="py-1 px-2">सदस्यों से</th>
                                    <th className="py-1 px-2">गैर सदस्यों से</th>
                                </tr>
                            </thead>
                            <TableBody newRow={newRow} onToggleRow={handleAddRow} />
                        </table>
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
};

export default IncomePage;

// <th className="py-1 px-2">मध्यकालीन ऋण</th>
// <th className="py-1 px-2">कैश एण्ड केरी</th>
