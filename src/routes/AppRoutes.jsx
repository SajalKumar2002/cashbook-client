import React from "react";
import { Route, Routes } from "react-router-dom";

import Toggler from "../components/layout/Toggler.jsx";
import CreditTable from "../components/tables/CreditTable/CreditTable.jsx";
import DebitTable from "../components/tables/DebitTable/DebitTable.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Toggler />}>
        <Route index element={<CreditTable />} />
        <Route path="/Credit" element={<CreditTable />} />
        <Route path="/Debit" element={<DebitTable />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
