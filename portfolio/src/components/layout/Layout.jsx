import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import SmoothCursor from "@/components/ui/SmoothCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

function SpaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="space-nebula" />

      <div className="space-sky">
        <div className="star-layer stars-dim" />
        <div className="star-layer stars-twinkle-a" />
        <div className="star-layer stars-twinkle-b" />
        <div className="star-layer stars-bright" />
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout() {
  return (
    <div className="relative min-h-svh">
      <ScrollToTop />
      <SmoothCursor />
      <SpaceBackground />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default Layout;
