import { useState } from "react";
import { Calendar, Search, X } from "lucide-react";

const Filter = ({ isOpen, onApplyFilter }) => {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const handleApplyFilter = () => {
        onApplyFilter({ startDate, endDate });
    };

    const handleClear = () => {
        setStartDate("");
        setEndDate("");
    };

    if (!isOpen) return null;

    return (
        <div className="filter-container bg-light p-2 mb-2 border rounded shadow-sm">
            <div className="row g-2 align-items-end">
                <div className="col-md-4">
                    <div className="input-group input-group-sm">
                        <span className="input-group-text bg-white">
                            <Calendar size={14} />
                        </span>
                        <input
                            type="date"
                            className="form-control form-control-sm"
                            placeholder="Start Date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="input-group input-group-sm">
                        <span className="input-group-text bg-white">
                            <Calendar size={14} />
                        </span>
                        <input
                            type="date"
                            className="form-control form-control-sm"
                            placeholder="End Date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-4 d-flex gap-1">
                    <button
                        className="btn btn-sm btn-primary d-flex align-items-center gap-1 flex-grow-1"
                        onClick={handleApplyFilter}
                    >
                        <Search size={14} />
                        <span>Apply</span>
                    </button>
                    <button
                        className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                        onClick={handleClear}
                        title="Clear filters"
                    >
                        <X size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Filter;
