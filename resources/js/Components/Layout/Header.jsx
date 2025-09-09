import { router } from "@inertiajs/react";
import { Menu, User, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";

const Header = ({ auth, toggleSidebar }) => {
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <header className="app-header">
            <div className="container-fluid">
                <div className="header-content">
                    <div className="header-left">
                        <button
                            className="hamburger-btn"
                            onClick={toggleSidebar}
                            aria-label="Toggle sidebar"
                        >
                            <Menu size={20} />
                        </button>
                    </div>

                    <div className="header-center">
                        <h1 className="org-title">बहुउद्देशीय साधन सहकारी समिति लि0 भारापुर</h1>
                    </div>

                    <div className="header-right">
                        {auth && auth.user && (
                            <div className="dropdown">
                                <button
                                    className="dropdown-toggle"
                                    type="button"
                                    id="userDropdown"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                    onClick={() => setShowDropdown(!showDropdown)}
                                >
                                    <User size={18} className="me-2" />
                                    <span>{auth.user.name}</span>
                                    {/* <ChevronDown size={16} className="ms-2" /> */}
                                </button>
                                <ul className={`dropdown-menu ${showDropdown ? 'show' : ''}`} aria-labelledby="userDropdown">
                                    <li>
                                        <button className="dropdown-item" type="button" onClick={handleLogout}>
                                            <LogOut size={16} className="me-2" />
                                            <span>Logout</span>
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
