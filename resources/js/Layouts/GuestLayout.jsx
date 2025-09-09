import React from 'react';

const GuestLayout = ({ children }) => {
    return (
        <div className="guest-layout">
            <div className="welcome-banner">
                <div className="society-branding">
                    <h1 className="society-name">बहुउद्देशीय साधन सहकारी समिति लि0</h1>
                    <div className="society-tagline">Society Cashbook Management System</div>
                </div>
            </div>

            <div className="auth-container">
                {children}
            </div>

            <footer className="guest-footer">
                <p>&copy; {new Date().getFullYear()} Society Cashbook</p>
            </footer>
        </div>
    );
};

export default GuestLayout;
