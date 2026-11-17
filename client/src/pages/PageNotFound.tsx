import Footer from "@/components/root/Footer";
import Header from "@/components/root/Header";
import { Button } from "@/components/ui/button";
import { HomeIcon, HeadsetIcon } from "lucide-react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="relative flex-1 bg-linear-to-b from-zinc-900 via-neutral-950 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

        <div className="relative mx-auto flex w-full max-w-md min-h-[60vh] sm:min-h-dvh flex-col items-center justify-center gap-4 text-white">
          <div className="text-center">
            <h3 className="text-8xl font-semibold sm:text-9xl">404</h3>
            <h4 className="text-2xl font-semibold">Page Not Found</h4>
          </div>

          <p className="text-center text-base">
            Sorry, the page you're looking for doesn't exist or may have been
            moved.
          </p>

          <div className="flex justify-center gap-2">
            <Link to="/">
              <Button
                variant="secondary"
                className="rounded-md transition-all duration-200 hover:scale-105"
              >
                <HomeIcon />
                Go Home
              </Button>
            </Link>

            <Button
              variant="outline"
              className="rounded-md bg-transparent transition-all duration-200 hover:scale-105"
            >
              <HeadsetIcon />
              Contact Support
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PageNotFound;
