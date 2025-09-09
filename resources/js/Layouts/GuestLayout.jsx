import React from 'react';

const GuestLayout = ({ children }) => {
    return (
        <div className="d-flex flex-column vh-100 align-items-center justify-content-center bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card shadow">
                            <div className="card-header bg-navbar text-white text-center py-3">
                                <h4 className="mb-0 fw-bold">बहुउद्देशीय साधन सहकारी समिति लि0</h4>
                            </div>
                            <div className="card-body p-4">
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuestLayout;
