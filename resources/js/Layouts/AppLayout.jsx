import { useState } from "react";
import { usePage } from "@inertiajs/react";
import Header from "@/Components/Layout/Header";
import Sidebar from "@/Components/Layout/Sidebar";

const AppLayout = ({ children }) => {
    const { auth } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="app-container">
            <Header auth={auth} toggleSidebar={toggleSidebar} />

            <div className="app-body">
                <Sidebar isOpen={sidebarOpen} />

                <main className="app-content d-flex flex-column" style={{ height: "calc(100vh - 64px)" }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AppLayout;
