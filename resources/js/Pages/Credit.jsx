import { useState } from "react";

import AppLayout from "@/Layouts/AppLayout";

import CreditTableBody from "@/components/layout/CreditTable/CreditTableBody";
import CreditTableHeader from "@/components/layout/CreditTable/CreditTableHeader";

const Credit = () => {
    const [newRow, setNewRow] = useState(false);

    return (
        <AppLayout>
            <div className="position-relative">
                <button className="btn position-fixed add-row-btn me-4" onClick={() => setNewRow((prev) => !prev)}>
                    <img src="/AddCircle-Bold-44px.svg" alt="Add" />
                </button>
                <div className="table-responsive">
                    <table className="table table-secondary table-borderless table-striped table-hover text-nowrap mb-0">
                        <CreditTableHeader />
                        <CreditTableBody />
                    </table>
                </div>
            </div>
        </AppLayout>
    );
};

export default Credit;
