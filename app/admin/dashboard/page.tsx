// "use client";

// import {
//   LayoutDashboard,
//   Box,
//   Truck,
//   Calendar,
//   Briefcase,
//   FileText,
//   Settings,
//   Search,
//   Bell,
// } from "lucide-react";
// import { useRouter, usePathname } from "next/navigation";
// import Link from "next/link";
// import Image from "next/image";

// export default function Dashboard() {
//   const router = useRouter();
//   const pathname = usePathname();

//   const handleLogout = () => {
//     document.cookie =
//       "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00";
//     router.push("/admin/login");
//   };

//   const menu = [
//     { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
//     { name: "Products", icon: Box, path: "/admin/products" },
//     { name: "Distributors", icon: Truck, path: "/admin/distributors" },
//     { name: "Events", icon: Calendar, path: "/admin/events" },
//     { name: "Careers", icon: Briefcase, path: "/admin/careers" },
//     { name: "Applications", icon: FileText, path: "/admin/applications" },
//     { name: "Settings", icon: Settings, path: "/admin/settings" },
//   ];

//   return (
//     <div className="flex h-screen bg-[#F7F8FA]">

//       {/* SIDEBAR */}
//       <div className="w-[250px] bg-[#2B176F] text-white flex flex-col justify-between p-5">

//         <div>
//           <div className="flex items-center gap-3 mb-8">
//             <Image src="/logo.jpg" width={36} height={36} alt="logo" className="rounded-md" />
//             <h1 className="font-semibold text-sm">Larsun Labs</h1>
//           </div>

//           <ul className="space-y-2 text-sm">
//             {menu.map((item, i) => {
//               const isActive = pathname === item.path;

//               return (
//                 <Link key={i} href={item.path}>
//                   <li
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer
//                     ${
//                       isActive
//                         ? "bg-[#3A248C] text-orange-400"
//                         : "text-gray-300 hover:bg-[#3A248C]/50"
//                     }`}
//                   >
//                     <item.icon size={16} />
//                     {item.name}
//                   </li>
//                 </Link>
//               );
//             })}
//           </ul>
//         </div>

//         {/* USER */}
//         <div className="bg-[#3A248C] p-3 rounded-lg">
//           <div className="flex items-center gap-3 mb-3">
//             <div className="w-9 h-9 bg-gray-300 rounded-full" />
//             <div>
//               <p className="text-sm font-medium">Dr. Aris Thorne</p>
//               <p className="text-xs text-gray-300">Chief Administrator</p>
//             </div>
//           </div>

//           <button
//             onClick={handleLogout}
//             className="w-full bg-orange-500 py-2 rounded text-sm font-medium"
//           >
//             Sign Out
//           </button>
//         </div>
//       </div>

//       {/* MAIN */}
//       <div className="flex-1 p-6">

//         {/* TOP */}
//         <div className="flex justify-between items-center mb-6">
//           <div className="flex items-center bg-white px-4 py-2 rounded-md border w-[380px]">
//             <Search size={16} className="text-gray-400 mr-2" />
//             <input
//               placeholder="Search product, analytics, files..."
//               className="outline-none text-sm w-full"
//             />
//           </div>

//           <div className="flex items-center gap-4">
//             <Bell size={18} className="text-gray-500" />
//             <div className="text-right">
//               <p className="text-sm font-medium">Larsun Labs Admin</p>
//               <p className="text-xs text-gray-400">Session: 4h 12m</p>
//             </div>
//           </div>
//         </div>

//         {/* TITLE */}
//         <h1 className="text-xl font-semibold text-[#2B176F]">
//           Dashboard
//         </h1>
//         <p className="text-sm text-gray-500 mb-6">
//           Welcome back, here is what's happening at Larsun Labs today.
//         </p>

//         {/* STATS — FLAT STYLE */}
//         <div className="bg-white border rounded-lg divide-y mb-6">
//           {[
//             { title: "Total Products", value: "94", badge: "+12%" },
//             { title: "Distributors", value: "28", badge: "Active" },
//             { title: "Job Applications", value: "156", badge: "New" },
//             { title: "Events Count", value: "5", badge: "Upcoming" },
//           ].map((item, i) => (
//             <div key={i} className="flex justify-between p-4 items-center">
//               <div>
//                 <p className="text-xs text-gray-400">{item.title}</p>
//                 <p className="text-lg font-semibold">{item.value}</p>
//               </div>
//               <span className="text-xs bg-gray-100 px-2 py-1 rounded">
//                 {item.badge}
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* CONTENT */}
//         <div className="grid grid-cols-3 gap-6">

//           {/* LEFT */}
//           <div className="col-span-2 bg-white border rounded-lg p-4">
//             <h3 className="font-medium mb-4">Recently Added Products</h3>

//             <div className="flex justify-between items-center mb-4">
//               <div>
//                 <p className="text-sm font-medium">Neurophern Blue 500mg</p>
//                 <p className="text-xs text-gray-400">Added by Admin • 2 hours ago</p>
//               </div>
//               <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
//                 In Stock
//               </span>
//             </div>

//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-sm font-medium">Larsun-X Vaccine V2</p>
//                 <p className="text-xs text-gray-400">Added by Research Team • 5 hours ago</p>
//               </div>
//               <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
//                 Research
//               </span>
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="bg-[#FF7A00] text-white p-5 rounded-lg">
//             <h3 className="font-medium mb-4">Add Product</h3>
//             <p className="text-sm opacity-90">
//               Administrative tools and quick actions.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import {
  LayoutDashboard,
  Box,
  Truck,
  Calendar,
  Briefcase,
  FileText,
  Settings,
  Search,
  Bell,
  Plus,
  UserPlus,
  ClipboardList,
} from "lucide-react";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function Dashboard() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    document.cookie = "admin-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00";
    router.push("/admin/login");
  };

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { name: "Products", icon: Box, path: "/admin/products" },
    { name: "Distributors", icon: Truck, path: "/admin/distributors" },
    { name: "Events", icon: Calendar, path: "/admin/events" },
    { name: "Careers", icon: Briefcase, path: "/admin/careers" },
    { name: "Applications", icon: FileText, path: "/admin/applications" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  return (
    <div className="flex h-screen bg-[#F6F7FB]">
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
            <h1 className="font-semibold text-sm">Larsun Labs</h1>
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

      {/* MAIN */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[420px]">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              placeholder="Search product, analytics, files..."
              className="outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-4">
            <Bell size={18} className="text-gray-500" />
            <div className="text-right">
              <p className="text-sm font-medium text-[#2B176F]">
                Larsun Labs Admin
              </p>
              <p className="text-xs text-gray-400">Session: 4h 12m</p>
            </div>
          </div>
        </div>

        {/* TITLE */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="w-[4px] h-[24px] bg-orange-500 rounded-sm"></div>
            <h1 className="text-[22px] font-semibold text-[#2B176F]">
              Dashboard
            </h1>
          </div>

          <p className="text-[13px] text-gray-500 mt-1 ml-[7px]">
            Welcome back, here is what's happening at Larsun Labs today.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-5 mb-6">
          {/* CARD 1 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="w-9 h-9 bg-[#F3F4F8] rounded-md flex items-center justify-center">
                📦
              </div>
              <span className="text-[11px] bg-green-100 text-green-600 px-2 py-[2px] rounded">
                +12%
              </span>
            </div>

            <p className="text-[12px] text-gray-400">Total Products</p>
            <h2 className="text-[20px] font-semibold text-[#2B176F] mt-1">
              94
            </h2>
          </div>

          {/* CARD 2 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="w-9 h-9 bg-[#F3F4F8] rounded-md flex items-center justify-center">
                🚚
              </div>
              <span className="text-[11px] bg-orange-100 text-orange-600 px-2 py-[2px] rounded">
                Active
              </span>
            </div>

            <p className="text-[12px] text-gray-400">Distributors</p>
            <h2 className="text-[20px] font-semibold text-[#2B176F] mt-1">
              28
            </h2>
          </div>

          {/* CARD 3 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="w-9 h-9 bg-[#F3F4F8] rounded-md flex items-center justify-center">
                📄
              </div>
              <span className="text-[11px] bg-red-100 text-red-500 px-2 py-[2px] rounded">
                New
              </span>
            </div>

            <p className="text-[12px] text-gray-400">Job Applications</p>
            <h2 className="text-[20px] font-semibold text-[#2B176F] mt-1">
              156
            </h2>
          </div>

          {/* CARD 4 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="w-9 h-9 bg-[#F3F4F8] rounded-md flex items-center justify-center">
                📅
              </div>
              <span className="text-[11px] bg-purple-100 text-purple-600 px-2 py-[2px] rounded">
                Upcoming
              </span>
            </div>

            <p className="text-[12px] text-gray-400">Events Count</p>
            <h2 className="text-[20px] font-semibold text-[#2B176F] mt-1">5</h2>
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="col-span-2">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-[18px] font-semibold text-[#2B176F]">
                Recent Activity
              </h2>
              <span className="text-[13px] font-medium text-[#2B176F] cursor-pointer">
                View All
              </span>
            </div>

            {/* CARD 1 */}
            <div className="bg-[#F8F9FC] rounded-xl border border-gray-200 overflow-hidden mb-5">
              {/* TITLE */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200">
                <div className="w-3 h-3 border-2 border-orange-500 rounded-full"></div>
                <p className="text-[14px] font-semibold text-[#2B176F]">
                  Recently Added Products
                </p>
              </div>

              {/* ITEM 1 */}
              <div className="flex justify-between items-center px-5 py-4 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#EEF1F8] rounded-xl flex items-center justify-center text-lg">
                    🔗
                  </div>

                  <div>
                    <p className="text-[14px] font-semibold text-[#2B176F]">
                      Neurophern Blue 500mg
                    </p>
                    <p className="text-[12px] text-gray-500">
                      Added by Admin • 2 hours ago
                    </p>
                  </div>
                </div>

                <span className="text-[12px] bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium">
                  In Stock
                </span>
              </div>

              {/* ITEM 2 */}
              <div className="flex justify-between items-center px-5 py-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#EEF1F8] rounded-xl flex items-center justify-center text-lg">
                    🧪
                  </div>

                  <div>
                    <p className="text-[14px] font-semibold text-[#2B176F]">
                      Larsun-X Vaccine V2
                    </p>
                    <p className="text-[12px] text-gray-500">
                      Added by Research Team • 5 hours ago
                    </p>
                  </div>
                </div>

                <span className="text-[12px] bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
                  Research
                </span>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-[#F8F9FC] rounded-xl border border-gray-200 overflow-hidden">
              {/* TITLE */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200">
                <div className="w-3 h-3 border-2 border-blue-500 rounded-full"></div>
                <p className="text-[14px] font-semibold text-[#2B176F]">
                  New Job Applications
                </p>
              </div>

              {/* ITEM 1 */}
              <div className="flex justify-between items-center px-5 py-4 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <img
                    src="https://i.pravatar.cc/100?img=1"
                    alt="Sarah Connor"
                    className="w-10 h-10 rounded-full"
                  />

                  <div>
                    <p className="text-[14px] font-semibold text-[#2B176F]">
                      Sarah Connor
                    </p>
                    <p className="text-[12px] text-gray-500">
                      Senior Lab Technician • 1 hour ago
                    </p>
                  </div>
                </div>

                <span className="text-[12px] bg-purple-100 text-purple-600 px-3 py-1 rounded-full font-medium">
                  Review
                </span>
              </div>

              {/* ITEM 2 */}
              <div className="flex justify-between items-center px-5 py-4">
                <div className="flex items-center gap-4">
                  <img
                    src="https://i.pravatar.cc/100?img=2"
                    alt="James Smith"
                    className="w-10 h-10 rounded-full"
                  />

                  <div>
                    <p className="text-[14px] font-semibold text-[#2B176F]">
                      James Smith
                    </p>
                    <p className="text-[12px] text-gray-500">
                      Logistics Manager • 3 hours ago
                    </p>
                  </div>
                </div>

                <span className="text-[12px] bg-purple-100 text-purple-600 px-3 py-1 rounded-full font-medium">
                  Review
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* QUICK ACTIONS SECTION */}
            <div>
              <h2 className="text-[18px] font-semibold text-[#2B176F] mb-4">
                Quick Actions
              </h2>

              {/* 🔶 ORANGE CARD */}
              <div className="bg-gradient-to-b from-[#FF8A1F] to-[#FF7A00] rounded-2xl p-5 text-white">
                {/* INSIDE TITLE */}
                <h3 className="text-[15px] font-semibold mb-4">
                  Administrative Tasks
                </h3>

                {/* BUTTONS */}
                <div className="space-y-4">
                  <button className="w-full flex items-center gap-4 bg-[#FF922E] rounded-xl px-4 py-4">
                    <div className="w-10 h-10 bg-[#FF7A00] rounded-lg flex items-center justify-center">
                      +
                    </div>
                    <span className="text-[14px] font-medium">Add Product</span>
                  </button>

                  <button className="w-full flex items-center gap-4 bg-[#FF922E] rounded-xl px-4 py-4">
                    <div className="w-10 h-10 bg-[#FF7A00] rounded-lg flex items-center justify-center">
                      👥
                    </div>
                    <span className="text-[14px] font-medium">
                      Add Distributor
                    </span>
                  </button>

                  <button className="w-full flex items-center gap-4 bg-[#FF922E] rounded-xl px-4 py-4">
                    <div className="w-10 h-10 bg-[#FF7A00] rounded-lg flex items-center justify-center">
                      📄
                    </div>
                    <span className="text-[14px] font-medium">Add Job</span>
                  </button>
                </div>

                {/* DAILY TIP */}
                <div className="mt-6 border border-white/30 rounded-xl p-4">
                  <p className="text-[14px] font-semibold mb-2">💡 Daily Tip</p>
                  <p className="text-[13px] text-white/90">
                    Maintain your inventory levels by reviewing the "Products"
                    tab weekly to ensure stock accuracy across all distributors.
                  </p>
                </div>
              </div>
            </div>

            {/* UPCOMING EVENT */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-[14px] font-semibold text-[#2B176F] mb-3">
                Upcoming Event
              </h3>

              <div className="flex items-center gap-4">
                {/* DATE BOX */}
                <div className="w-14 h-14 bg-[#EEF1F8] rounded-lg flex flex-col items-center justify-center">
                  <span className="text-[10px] font-semibold text-gray-500">
                    OCT
                  </span>
                  <span className="text-[16px] font-bold text-[#2B176F] leading-none">
                    24
                  </span>
                </div>

                {/* EVENT DETAILS */}
                <div>
                  <p className="text-[14px] font-semibold text-[#2B176F]">
                    PharmaExpo 2024
                  </p>
                  <p className="text-[12px] text-gray-500">
                    Convention Center • 10:00 AM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
