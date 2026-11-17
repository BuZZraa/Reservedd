import { Link } from "react-router";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";

function Footer() {
  const { isAuthenticated } = useAuthStore();

  return (
    <footer className="p-10 bg-[#FAFAFA]">
      <div className="flex flex-col gap-6 justify-between pb-10 text-center sm:flex-row sm:text-start">
        <div className="flex flex-col justify-start gap-4">
          <div className="flex flex-col items-center sm:items-start">
            <Link to="/">
              <img
                src="/reserveddLogo.png"
                alt="Reservedd App Logo"
                width={180}
              />
            </Link>
            <p className="ml-3">
              Discover, book, and experience the best events around you.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 ml-3 sm:justify-start">
            <Button
              variant="outline"
              size="icon"
              className="rounded-lg transition duration-200 hover:scale-110"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="M11.703 5.616c.03-.905.278-2.237 1.145-3.112c.805-.813 1.785-1.209 2.395-1.39a.347.347 0 0 1 .45.353c-.04.866-.268 2.158-.856 2.85c-.554.652-1.444 1.516-2.749 1.662a.348.348 0 0 1-.385-.363"
                ></path>
                <path
                  fill="#000"
                  d="M13.937 22.17c.627.24 1.26.482 1.833.482c1.227 0 4.798-2.83 4.926-5.768a.4.4 0 0 0-.215-.36c-.908-.508-2.392-1.774-2.443-3.615c-.06-2.146 1.017-3.85 1.832-4.555c.184-.159.247-.439.083-.617c-.742-.81-2.234-1.925-3.596-1.898c-.99.02-1.883.39-2.65.706c-.587.243-1.1.455-1.526.455c-.403 0-.887-.21-1.443-.453c-.748-.326-1.626-.708-2.61-.708c-1.824 0-5.428 1.513-5.428 7.352c0 3.095 3.195 9.543 5.892 9.461c.582 0 1.204-.24 1.822-.48c.608-.236 1.211-.47 1.767-.47c.537 0 1.143.233 1.756.468"
                ></path>
              </svg>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-lg transition duration-200 hover:scale-110"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  fillRule="evenodd"
                  d="M6.712 3.97a59.4 59.4 0 0 1 10.576 0l1.518.136A3.28 3.28 0 0 1 21.76 6.9a35.3 35.3 0 0 1 0 10.2a3.28 3.28 0 0 1-2.954 2.793l-1.518.136a59.4 59.4 0 0 1-10.576 0l-1.518-.136A3.28 3.28 0 0 1 2.24 17.1a35.3 35.3 0 0 1 0-10.2a3.28 3.28 0 0 1 2.954-2.794zm-.856 2.87a.75.75 0 0 0-1.106.66V17a.75.75 0 0 0 1.5 0V8.756l5.394 2.904c.222.12.49.12.712 0l5.394-2.904V17a.75.75 0 0 0 1.5 0V7.5a.75.75 0 0 0-1.106-.66L12 10.148z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-lg transition duration-200 hover:scale-110"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="M4.983 2.821a2.188 2.188 0 1 0 0 4.376a2.188 2.188 0 1 0 0-4.376m4.254 6.034v12.139h3.769v-6.003c0-1.584.298-3.118 2.262-3.118c1.937 0 1.961 1.811 1.961 3.218v5.904H21v-6.657c0-3.27-.704-5.783-4.526-5.783c-1.835 0-3.065 1.007-3.568 1.96h-.051v-1.66zm-6.142 0H6.87v12.139H3.095z"
                ></path>
              </svg>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-lg transition duration-200 hover:scale-110"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="M8 20.156c-.765.029-1.529-.127-2.198-.506a4.7 4.7 0 0 1-1.069-.856a11 11 0 0 1-.729-.876q-.454-.588-.658-.76C3.25 17.076 3.131 17 3 17a1 1 0 0 1 0-2c1.221 0 1.915.826 2.587 1.696c.344.446.702.931 1.202 1.215c.369.209.793.27 1.211.243V18c0-.749.027-1.481.295-2.19c-2.083-.477-3.829-1.805-4.696-3.784C3.183 11.073 3 10.037 3 9c0-1.117.316-2.187.895-3.14c-.316-1.087-.242-2.183.177-3.231A1 1 0 0 1 5 2c.416 0 .833.067 1.241.141a16 16 0 0 1 2.832.814a13.1 13.1 0 0 1 5.854 0a16 16 0 0 1 2.832-.814C18.167 2.067 18.584 2 19 2c.409 0 .777.249.928.629c.419 1.048.493 2.144.177 3.231c.579.953.895 2.023.895 3.14c0 1.037-.183 2.073-.599 3.026c-.867 1.979-2.613 3.307-4.696 3.784c.268.709.295 1.441.295 2.19v3a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1Z"
                ></path>
              </svg>
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-xl">Discover</h3>
          <ul className="flex flex-col gap-2">
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              Events
            </li>
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              Categories
            </li>
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              Venues
            </li>
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              Local Experiences
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-xl">Account</h3>
          <ul className="flex flex-col gap-2">
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              My Bookings
            </li>
            {!isAuthenticated && (
              <>
                <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
                  Sign In
                </li>
                <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
                  Create Account
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-xl">For Organizers</h3>
          <ul className="flex flex-col gap-2">
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              List an Event
            </li>
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              Event Guidelines
            </li>
            <li className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer">
              Contact Us
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-2 border-t-2 pt-10 text-center md:flex-row">
        <p className="font-medium">
          &copy; {new Date().getFullYear()} Reservedd. All rights reserved.
        </p>
        <div className="flex flex-col gap-2 font-medium sm:flex-row sm:gap-6">
          <Link
            to="/about"
            className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer"
          >
            Terms of Service
          </Link>
          <Separator orientation="vertical" className="bg-gray-700" />
          <Link
            to="/privacy-policy"
            className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer"
          >
            Privacy Policy
          </Link>
          <Separator orientation="vertical" className="bg-gray-700" />
          <Link
            to="/contact"
            className="transition-all duration-200 hover:scale-105 hover:underline hover:cursor-pointer"
          >
            Help Center
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
