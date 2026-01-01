import { Routes, Route } from "react-router-dom";
import { Outlet}  from "react-router-dom";
import Navbar from "./Components/Navbar";
import Dashboard from "./pages/Dashboard";
import ResumeForm from "./pages/ResumeForm";
import Templates from "./pages/Templates";

const AppLayout = () => {
  return (
    <Routes>
      <Navbar/>
      <Outlet />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/resume-form" element={<ResumeForm />} />
      <Route path="/templates" element={<Templates />} />
    </Routes>
  );
};

export default AppLayout;
