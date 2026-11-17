import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  UserIcon,
  SettingsIcon,
  CreditCardIcon,
  BellIcon,
  LogOutIcon,
  ChevronDown,
} from "lucide-react";
import api from "@/lib/api";

function Header() {
  const { user, isAuthenticated, logoutUser } = useAuthStore();

  async function logout() {
    try {
      await api.post("/api/auth/logout");
    } catch (error) {
      console.error("Logout error: ",error);

    } finally {
      logoutUser();
    }
  }

  const listItems = [
    {
      icon: <UserIcon />,
      property: "Profile",
    },
    {
      icon: <SettingsIcon />,
      property: "Settings",
    },
    {
      icon: <CreditCardIcon />,
      property: "Billing",
    },
    {
      icon: <BellIcon />,
      property: "Notifications",
    },
    {
      icon: <LogOutIcon />,
      property: "Sign Out",
      onclick: async () => await logout(),
    },
  ];

  return (
    <header className="relative overflow-hidden border border-white/60 bg-[#FAFAFA]">
      <nav className="flex flex-col items-center justify-between px-8 gap-3 py-4 border-gray-100 sm:flex-row">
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

        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className="group flex h-auto max-w-50 items-center gap-2 rounded-md px-2 py-1.5"
                >
                  <Avatar className="size-9 shrink-0">
                    <AvatarImage
                      src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                      alt="User"
                    />
                    <AvatarFallback className="text-xs">HR</AvatarFallback>
                  </Avatar>

                  {user && (
                    <div className="flex items-center gap-1">
                      <span className="min-w-0 truncate text-sm font-medium text-gray-800">
                        {user.name}
                      </span>
                      <ChevronDown className="size-4 transition-transform duration-300 group-data-popup-open:rotate-180" />{" "}
                    </div>
                  )}
                </Button>
              }
            />

            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>

                {listItems.map((item, index) => (
                  <DropdownMenuItem
                    key={index}
                    className="cursor-pointer rounded-md transition duration-200 hover:-translate-y-0.5"
                    onClick={item.onclick}
                  >
                    {item.icon}
                    <span>{item.property}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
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
        )}
      </nav>
    </header>
  );
}

export default Header;
