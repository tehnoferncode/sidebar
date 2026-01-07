import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";

import Dashboardn from "./pages/Dashboardn";
import Usersn from "./pages/Usersn";
import ApiCrud from "./pages/ApiCrud";
import NotFoundn from "./pages/NotFoundn";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Admin Layout with Sidebar */}
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboardn />} />
          <Route path="/users" element={<Usersn />} />
          <Route path="/api-crud" element={<ApiCrud />} />
        </Route>

        <Route path="*" element={<NotFoundn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
