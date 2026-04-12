"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Box,
  Truck,
  Calendar,
  Briefcase,
  FileText,
  Settings,
} from "lucide-react";
import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // Check if this is the login page
  const isLoginPage = pathname === "/admin/login";

  // Check if user is authenticated on mount
  useEffect(() => {
    if (!isLoginPage) {
      const isLoggedIn = document.cookie.includes("admin-auth=true");
      if (!isLoggedIn) {
        router.push("/admin/login");
      }
    }
  }, [router, isLoginPage]);

  const handleLogout = () => {
    // Clear all auth-related cookies
    document.cookie =
      "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
    document.cookie =
      "admin-remember=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";

    // Redirect to login immediately
    router.refresh();
    router.push("/admin/login");
  };

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Products", icon: Box, path: "/admin/products" },
    { name: "Distributors", icon: Truck, path: "/admin/distributors" },
    { name: "Events", icon: Calendar, path: "/admin/eventss" },
    { name: "Careers", icon: Briefcase, path: "/admin/careers" },
    { name: "Applications", icon: FileText, path: "/admin/applicationss" },
    { name: "Settings", icon: Settings, path: "/admin/settingss" },
  ];

  // If on login page, only render children without sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen">
      {/* SIDEBAR */}
      <div className="w-[250px] bg-[#2B176F] text-white flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <Image
              src="/logo.jpg"
              width={36}
              height={36}
              alt="logo"
              className="rounded-md"
            />
            <h1 className="text-sm font-semibold">Larsun Labs</h1>
          </div>

          <ul className="space-y-2 text-sm">
            {menu.map((item, i) => {
              const isActive = pathname === item.path;

              return (
                <Link key={i} href={item.path}>
                  <li
                    className={`flex items-center gap-3 px-3 py-2 rounded-md
                    ${
                      isActive
                        ? "bg-[#3A248C] text-orange-400"
                        : "text-gray-300 hover:bg-[#3A248C]/50"
                    }`}
                  >
                    <item.icon size={16} />
                    {item.name}
                  </li>
                </Link>
              );
            })}
          </ul>
        </div>

        {/* USER */}
        <div className="bg-[#3A248C] p-3 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-gray-300 rounded-full" />
            <div>
              <p className="text-sm font-medium">Dr. Aris Thorne</p>
              <p className="text-xs text-gray-300">Chief Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-[#FF7A00] hover:bg-[#e96f00] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 rounded-md py-2 text-sm font-medium cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="flex-1 overflow-y-auto bg-[#F6F7FB]">{children}</div>
    </div>
  );
}
