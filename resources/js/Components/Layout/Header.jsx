import { Link, router } from "@inertiajs/react";
import { useState } from "react";
import { Menu, User, ChevronDown, BarChart3, LogOut } from "lucide-react";

const Header = ({ auth, toggleSidebar }) => {
    const [showDropdown, setShowDropdown] = useState(false);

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
                            <div className="user-dropdown">
                                <button
                                    className="user-dropdown-toggle"
                                    onClick={() => setShowDropdown(!showDropdown)}
                                >
                                    <User size={18} className="me-2" />
                                    <span>{auth.user.name}</span>
                                    <ChevronDown size={16} className="ms-1" />
                                </button>
                                <div className={`user-dropdown-menu ${showDropdown ? 'show' : ''}`}>
                                    <Link href="/dashboard" className="dropdown-item">
                                        <BarChart3 size={16} className="me-2" /> Dashboard
                                    </Link>
                                    <button onClick={() => router.post('/logout')} className="dropdown-item">
                                        <LogOut size={16} className="me-2" /> Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
