import { Link } from "react-router";
import { Button } from "@/components/ui/button";

function Header() {
  return (
    <header className="relative overflow-hidden border border-white/60 bg-[#FAFAFA]">
      <nav className="flex flex-col items-center justify-between px-8 gap-3 py-4  border-gray-100 sm:flex-row">
        <Link to="/">
          <img src="/reserveddLogo.png" alt="Reservedd App Logo" width={180} />
        </Link>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/discover"
            className="transition-all duration-200 hover:scale-105 hover:underline"
          >
            Discover
          </Link>
          <Link
            to="/bookings"
            className="transition-all duration-200 hover:scale-105 hover:underline"
          >
            My Bookings
          </Link>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button
            variant="outline"
            className="rounded-md transition-all duration-200 hover:scale-105 hover:bg-gray-100 hover:border-gray-400 hover:text-black"
          >
            <Link to="/login">Login</Link>
          </Button>

          <Button className="rounded-md transition-all duration-200 hover:scale-105">
            <Link to="/register">Get started</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
