import { useState, useEffect } from "react";
import { Form } from "@inertiajs/react";

import AppLayout from "@/Layouts/AppLayout";

import CreditTableBody from "@/components/credit/CreditTableBody";
import CreditTableHeader from "@/components/credit/CreditTableHeader";

const CreditPage = () => {
    const [newRow, setNewRow] = useState(false);

    const handleAddRow = () => {
        setNewRow((prev) => !prev);
    };

    return (
        <AppLayout>
            <div className="position-relative">
                <button
                    className="btn position-fixed add-row-btn me-4"
                    onClick={handleAddRow}>
                    {newRow ? (
                        <img
                            src="/CloseCircle-Bold-44px.svg"
                            alt="Add"
                        />
                    ) : (
                        <img
                            src="/AddCircle-Bold-44px.svg"
                            alt="Add"
                        />
                    )}
                </button>
                <div className="table-responsive">
                    <Form>
                        <table className="table table-secondary table-borderless table-striped table-hover text-nowrap mb-0">
                            <CreditTableHeader />
                            <CreditTableBody
                                newRow={newRow}
                                onToggleRow={handleAddRow}
                            />
                        </table>
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
};

export default CreditPage;
