import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";

const Dashboard = () => {
    return (
        <AppLayout>
            <Head title="Dashboard" />
            <div className="container py-4">
                <h1>Dashboard</h1>
                <div className="row mt-4">
                    <div className="col-md-6 mb-4">
                        <div className="card">
                            <div className="card-header">Income Summary</div>
                            <div className="card-body">
                                {/* Income summary content will go here */}
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 mb-4">
                        <div className="card">
                            <div className="card-header">Expense Summary</div>
                            <div className="card-body">
                                {/* Expense summary content will go here */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default Dashboard;
