import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

import PageTransition from "./PageTransition";

export default function MainLayout() {
  return (
    <div className="flex flex-col h-screen">
      <Header />

      <main className="flex-1 overflow-hidden">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
