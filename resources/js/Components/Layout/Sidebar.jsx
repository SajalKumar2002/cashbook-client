import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, TrendingDown, FileText } from "lucide-react";
import { route } from 'ziggy-js';

const Sidebar = ({ isOpen }) => {
    const [currentPath, setCurrentPath] = useState("");

    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    return (
        <aside className={`app-sidebar ${isOpen ? 'open' : 'closed'}`}>
            <nav className="sidebar-nav">
                <ul className="nav-list">
                    <li className="nav-item">
                        <Link
                            href={route('dashboard')}
                            className={`nav-link ${currentPath === '/' || currentPath === route('dashboard') ? 'active' : ''}`}
                        >
                            <BarChart3 size={18} />
                            <span className="nav-text">Dashboard</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link
                            href={route('income.index')}
                            className={`nav-link ${currentPath.includes('credit') || currentPath.includes('income') ? 'active' : ''}`}
                        >
                            <TrendingUp size={18} />
                            <span className="nav-text">Income</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link
                            href={route('expense.index')}
                            className={`nav-link ${currentPath.includes('debit') || currentPath.includes('expense') ? 'active' : ''}`}
                        >
                            <TrendingDown size={18} />
                            <span className="nav-text">Expense</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link
                            href={route('reports.index')}
                            className={`nav-link ${currentPath.includes('reports') ? 'active' : ''}`}
                        >
                            <FileText size={18} />
                            <span className="nav-text">Reports</span>
                        </Link>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
