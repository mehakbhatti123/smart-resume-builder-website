import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./Components/Home";
import SignupPage from "./Components/SignupPage";
import LoginPage from "./Components/SimpleLoginCard";
import Dashboard from "./Components/Dashboard";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Templates from "./Components/Templates";
import Header from "./Components/Header";
import ResumeForm from "./Components/ResumeForm";
import Builder from "./Components/Builder";
import { ResumeProvider } from "./Context/ResumeContext";

function AppLayout() {
  const location = useLocation();

  // ❌ Hide Header on these pages
  const hideHeaderRoutes = ["/", "/signup", "/login"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume-form" element={<ResumeForm />} />
        <Route path="/builder/:id" element={<Builder />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/templates" element={<Templates />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
         <ResumeProvider>
      <AppLayout />
    </ResumeProvider>
      
    </Router>
  );
}

export default App;
