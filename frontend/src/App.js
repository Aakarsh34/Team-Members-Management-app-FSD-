import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddMemberPage from "./pages/AddMemberPage";
import ViewMembersPage from "./pages/ViewMembersPage";
import MemberDetailsPage from "./pages/MemberDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddMemberPage />} />
        <Route path="/view" element={<ViewMembersPage />} />
        <Route path="/member/:id" element={<MemberDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

