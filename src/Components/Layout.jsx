import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom"; // 👈 yeh jagah pe child routes render honge

function Layout() {
  return (
    <div>
      <Header />   {/* Top navbar */}
      <main className="min-h-screen">
        <Outlet /> {/* Yahan route-specific page render hoga */}
      </main>
      <Footer />   {/* Bottom footer */}
    </div>
  );
}

export default Layout;
