import Navbar from "@/components/layout/Navbar";
import Toggler from "@/components/layout/Toggler";

const AppLayout = ({ children }) => {
    return (
        <div className="d-flex flex-column vh-100">
            <Navbar />
            <Toggler />
            <div className="flex-fill overflow-hidden">
                <div className="h-100 overflow-auto">{children}</div>
            </div>
        </div>
    );
};

export default AppLayout;
