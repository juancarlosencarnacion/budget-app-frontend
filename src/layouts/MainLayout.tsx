import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import PageTransition from "./PageTransition";

export default function MainLayout() {
  return (
    <>
      <div className="flex flex-col h-screen bg-[#05070B] overflow-hidden">
        <Header />

        <main
          className="
            flex-1 
            px-4 py-8 sm:px-8 
            overflow-y-auto 
          "
        >
          <div className="flex flex-col min-h-full">
            <PageTransition>
              <Outlet />
            </PageTransition>
            <Footer />
          </div>
        </main>
      </div>
    </>
  );
}
