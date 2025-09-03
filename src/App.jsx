import React from "react";
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";

import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Footer from "./components/layout/Footer";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <div className="d-flex flex-column vh-100">
          <Navbar />
          {/* <Sidebar /> */}
          {/* Main content would go here */}
          <AppRoutes />
          {/* <Footer /> */}
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
