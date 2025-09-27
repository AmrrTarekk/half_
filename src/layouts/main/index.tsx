import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import LoadingSpinner from "@components/LoadingSpinner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-dvh grid grid-cols-1 grid-rows-[auto_1fr] bgColor-gray">
      <Navbar />
      <main className="min-h-[60dvh]">
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
