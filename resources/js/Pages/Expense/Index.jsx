import { useState } from "react";
import AppLayout from "@/Layouts/AppLayout";
import TableBody from "@/components/Expense/TableBody";
import { Filter as FilterIcon, ChevronDown, ChevronUp, Plus, X } from "lucide-react";
import { Head } from "@inertiajs/react";

const ExpensePage = () => {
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
            <Head title="Expense Records" />
            <div className="container-fluid d-flex flex-column h-100">
                {/* Fixed header section */}
                <div className="position-sticky bg-white py-2" style={{ top: "64px", zIndex: 900 }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold text-secondary">
                            <span className="border-bottom border-2 border-primary pb-1">Expense Records</span>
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
                    <table className="table table-sm table-secondary table-bordered table-striped table-hover text-nowrap mb-0">
                        <thead className="table-secondary text-center align-middle sticky-top">
                            {/* Level - 1 */}
                            <tr>
                                <th className="p-0 position-sticky z-1 start-0 bg-secondary text-white" rowSpan={"4"}>
                                    क्र०
                                    <br />
                                    सं०
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    बाऊचर संख्या
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    खाते का पृष्ठ
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    किसे दिया
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    ग्राम
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    चैक नम्बर
                                </th>
                                <th className="py-1 px-2" colSpan={2}>
                                    कुल रूपया जो दिया गया
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    हिस्सा वापसी
                                </th>
                                <th className="py-1 px-2" colSpan={4}>
                                    ऋण जो दिया गया कृषक सदस्यों को
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    मध्यकालीन ऋण
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    सदस्यों को उपभोग अल्पकालीन ऋण
                                </th>
                                <th className="py-1 px-2" colSpan={4}>
                                    अमानत वापसी
                                </th>
                                <th className="py-1 px-2" colSpan={5}>
                                    ऋण जो सहकारी बैंक को अदा किया
                                </th>
                                <th className="py-1 px-2" colSpan={2}>
                                    सूद जो दिया गया
                                </th>
                                <th className="py-1 px-2" colSpan={6}>
                                    रूपया बाहर लगाया या अदा किया गया
                                </th>
                                <th className="py-1 px-2" colSpan={6}>
                                    माल जो खरीद किया
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    सायर खर्च
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    अन्य धन जो सदस्यों को दिया गया
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    अन्य धन जो सैन्ट्रल बैंक से या बैंक द्वारा दिया गया
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    अन्य व्यय
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    शेष रोकड
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    विवरण लिखने वाले खजान्ची/इन्चार्ज के हस्ताक्षर
                                </th>
                                <th className="py-1 px-2" rowSpan={4}>
                                    Action
                                </th>
                            </tr>

                            <tr>
                                <th className="py-1 px-2" rowSpan={3}>
                                    नगद
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    ट्रांसफर द्वारा
                                </th>
                                <th className="py-1 px-2" colSpan={4}>
                                    अल्पकालीन ऋण
                                </th>
                                <th className="py-1 px-2" colSpan={2}>
                                    सदस्यों को
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    ग्रामीण बचत केन्द्र
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    समिति को
                                </th>
                                <th className="py-1 px-2" colSpan={2}>
                                    अल्पकालीन ऋण
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    अकृषक उपभोग
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    मध्यकालीन
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    कैश एण्ड कैरी
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    ऋण पर
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    अमानतों पर
                                </th>
                                <th className="py-1 px-2" colSpan={4}>
                                    को-आपरेटिव बैंक में
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    इफको/ कृभको
                                </th>
                                <th className="py-1 px-2" rowSpan={3}>
                                    समितियों से
                                </th>
                                <th className="py-1 px-2" colSpan={6}>
                                    बिक्री की वस्तु
                                </th>
                            </tr>

                            <tr>
                                <th className="py-1 px-2" colSpan={2}>
                                    बडे कृषक
                                </th>
                                <th className="py-1 px-2" colSpan={2}>
                                    छोटे कृषक
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    सदस्यों को
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    गैर सदस्यों को
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    बडे कृषक
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    छोटे कृषक
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    प्रबन्धकीय खाता
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    सी0सी0एल0 ब्ण्ब्ण्स्ण्
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    कैश एण्ड कैरी
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    अन्य
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    खाद
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    Empty 1
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    Empty 2
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    Empty 3
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    स्टेशनरी
                                </th>
                                <th className="py-1 px-2" rowSpan={2}>
                                    डैड स्टॉक
                                </th>
                            </tr>

                            <tr>
                                <th>नगद</th>
                                <th>खाद</th>
                                <th>नगद</th>
                                <th>खाद</th>
                            </tr>
                        </thead>
                        <TableBody newRow={newRow} onToggleRow={handleAddRow} />
                    </table>
                </div>
            </div>
        </AppLayout>
    );
};

export default ExpensePage;
