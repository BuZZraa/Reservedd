import { Outlet } from "react-router";
import Header from "./Header";
import { Toaster } from "@/components/ui/sonner";
import Footer from "./Footer";

function RootLayout() {

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Toaster duration={3000} closeButton richColors theme="light" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
