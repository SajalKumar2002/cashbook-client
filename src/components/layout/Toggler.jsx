import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const Toggler = () => {
  const getCurrentView = () => {
    return location.pathname === "/Debit" ? "debit" : "credit";
  };

  const navigate = useNavigate();
  const location = useLocation();

  const [currentView, setCurrentView] = useState(getCurrentView());

  const handleToggle = () => {
    setCurrentView((prev) => (prev === "credit" ? "debit" : "credit"));
    navigate(currentView === "credit" ? "/Debit" : "/Credit");
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row multipurpose-row">
          <div className="col px-3 py-2">
            <div className="toggler-btn rounded d-flex">
              <button
                onClick={handleToggle}
                className={`btn px-5 rounded  ${
                  currentView === "credit" ? "text-white bg-success" : ""
                }`}
              >
                Credit
              </button>
              <button
                onClick={handleToggle}
                className={`btn px-5 rounded  ${
                  currentView === "debit" ? "text-white bg-danger" : ""
                }`}
              >
                Debit
              </button>
            </div>
          </div>
          <div className="col-3">
            <div className="row">
              <span className="">Filters</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-fill overflow-hidden">
        <div className="h-100 overflow-auto">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Toggler;
