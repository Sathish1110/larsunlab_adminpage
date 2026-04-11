// "use client";

// import Image from "next/image";
// import {
//   Search,
//   Bell,
//   Plus,
//   MapPin,
//   Calendar,
//   Pencil,
//   Trash2,
// } from "lucide-react";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function EventsPage() {
//   const [activeFilter, setActiveFilter] = useState("All");
//   const [openModal, setOpenModal] = useState(false);
//   const [editIndex, setEditIndex] = useState<number | null>(null);

//   const [form, setForm] = useState({
//     title: "",
//     location: "",
//     date: "",
//     type: "CONFERENCE",
//     color: "bg-[#2B176F]",
//     img: "",
//   });

//   const [events, setEvents] = useState([
//     {
//       title: "Biotech Global Summit 2024",
//       location: "Madurai Research Hub",
//       date: "Oct 24 - 26, 2024",
//       type: "CONFERENCE",
//       color: "bg-[#2B176F]",
//       img: "/e1.jpg",
//     },
//     {
//       title: "Precision Medicine Workshop",
//       location: "Chennai Innovation Lab",
//       date: "Nov 12, 2024",
//       type: "SEMINAR",
//       color: "bg-[#F59E0B]",
//       img: "/e2.jpg",
//     },
//     {
//       title: "Future of Pharma Expo",
//       location: "Marina Bay Sands, Chennai",
//       date: "Dec 05 - 08, 2024",
//       type: "EXHIBITION",
//       color: "bg-[#F97316]",
//       img: "/e3.jpg",
//     },
//     {
//       title: "Molecular Research Colloquium",
//       location: "Industrial Avenue, Trichy",
//       date: "Jan 15, 2025",
//       type: "CONFERENCE",
//       color: "bg-[#2B176F]",
//       img: "/e4.jpg",
//     },
//   ]);

//   const filteredEvents =
//     activeFilter === "All"
//       ? events
//       : events.filter((e) => e.type === activeFilter);

//   const handleAdd = () => {
//     setEvents([...events, form]);
//     setForm({
//       title: "",
//       location: "",
//       date: "",
//       type: "CONFERENCE",
//       color: "bg-[#2B176F]",
//       img: "",
//     });
//     setOpenModal(false);
//   };

//   const handleEdit = (index: number) => {
//     const eventCopy = { ...events[index] };
//     setForm(eventCopy);
//     setEditIndex(index);
//     setOpenModal(true);
//   };

//   const handleUpdate = () => {
//     const updated = [...events];
//     updated[editIndex!] = form;

//     setEvents(updated);
//     setForm({
//       title: "",
//       location: "",
//       date: "",
//       type: "CONFERENCE",
//       color: "bg-[#2B176F]",
//       img: "",
//     });
//     setEditIndex(null);
//     setOpenModal(false);
//   };

//   const handleDelete = (index: number) => {
//     setEvents(events.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="p-6 bg-[#F6F7FB] min-h-screen">
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-6">
//         <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[420px]">
//           <Search size={16} className="text-gray-400 mr-2" />
//           <input
//             placeholder="Search events, venues dates..."
//             className="outline-none text-sm w-full"
//           />
//         </div>

//         <div className="flex items-center gap-4">
//           <Bell size={18} className="text-gray-500" />
//           <div className="text-right">
//             <p className="text-sm font-semibold text-[#2B176F]">
//               Larsun Labs Admin
//             </p>
//             <p className="text-xs text-gray-400">Session: 4h 12m</p>
//           </div>
//         </div>
//       </div>

//       {/* TITLE */}
//       <div className="flex justify-between items-center mb-5">
//         <div>
//           <div className="flex items-center gap-2">
//             <div className="w-[4px] h-[22px] bg-orange-500"></div>
//             <h1 className="text-[30px] font-bold text-[#2B176F]">Events</h1>
//           </div>
//           <p className="text-sm text-gray-500 mt-1 max-w-[520px]">
//             Manage and oversee clinical breakthroughs, global seminars, and
//             laboratory exhibitions across all Larsun Labs facilities.
//           </p>
//         </div>

//         <button
//           onClick={() => {
//             setEditIndex(null); // reset edit mode
//             setForm({
//               title: "",
//               location: "",
//               date: "",
//               type: "CONFERENCE",
//               color: "bg-[#2B176F]",
//               img: "",
//             });
//             setOpenModal(true); // open modal
//           }}
//           className="bg-[#F97316] text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-orange-600 transition"
//         >
//           <Plus size={16} /> Add Event
//         </button>
//       </div>

//       {/* FILTER */}
//       <div className="flex justify-between items-center mb-6">
//         <div className="flex gap-3">
//           {["All", "CONFERENCE", "SEMINAR", "EXHIBITION"].map((item) => (
//             <button
//               key={item}
//               onClick={() => setActiveFilter(item)}
//               className={`px-4 py-1.5 rounded-full text-[13px] font-medium ${
//                 activeFilter === item
//                   ? "bg-[#2B176F] text-white"
//                   : "bg-gray-100 text-gray-600"
//               }`}
//             >
//               {item.charAt(0) + item.slice(1).toLowerCase()}
//             </button>
//           ))}
//         </div>

//         <p className="text-sm text-gray-400">
//           Showing {filteredEvents.length} of {events.length} Events
//         </p>
//       </div>

//       {/* CARDS */}
//       <div className="grid grid-cols-4 gap-6">
//         {filteredEvents.map((e) => {
//           const actualIndex = events.findIndex((event) => event === e);
//           return (
//             <div
//               key={actualIndex}
//               className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 ease-out hover:-translate-y-[3px] hover:shadow-lg"
//             >
//               {/* IMAGE */}
//               <div className="relative h-[150px]">
//                 <Image src={e.img} alt="" fill className="object-cover" />

//                 <span
//                   className={`absolute top-3 left-3 text-[10px] px-2.5 py-[3px] text-white rounded-full font-semibold ${e.color}`}
//                 >
//                   {e.type}
//                 </span>
//               </div>

//               {/* CONTENT */}
//               <div className="p-4">
//                 <h3 className="text-[15px] font-semibold text-[#2B176F] leading-tight">
//                   {e.title}
//                 </h3>

//                 <div className="mt-3 space-y-1 text-[12px] text-gray-500">
//                   <p className="flex items-center gap-2">
//                     <MapPin size={13} className="text-orange-500" />
//                     {e.location}
//                   </p>

//                   <p className="flex items-center gap-2">
//                     <Calendar size={13} className="text-orange-500" />
//                     {e.date}
//                   </p>
//                 </div>

//                 {/* FOOTER */}
//                 <div className="flex justify-between items-center mt-4">
//                   {/* AVATARS */}
//                   <div className="flex -space-x-2 items-center">
//                     <div className="w-7 h-7 bg-gray-300 rounded-full border-2 border-white"></div>
//                     <div className="w-7 h-7 bg-gray-400 rounded-full border-2 border-white"></div>
//                     <div className="w-7 h-7 bg-gray-500 rounded-full border-2 border-white"></div>

//                     <span className="text-xs ml-2 text-gray-500">+12</span>
//                   </div>

//                   {/* ACTIONS */}
//                   <div className="flex gap-3 text-gray-400 cursor-pointer">
//                     <Pencil
//                       size={18}
//                       onClick={() => handleEdit(actualIndex)}
//                       className="hover:text-orange-500 transition"
//                     />
//                     <Trash2
//                       size={18}
//                       onClick={() => handleDelete(actualIndex)}
//                       className="hover:text-red-500 transition"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* PAGINATION */}
//       <div className="flex justify-end items-center gap-2 mt-8">
//         <button className="text-gray-400 px-2">‹</button>

//         <button className="w-8 h-8 bg-[#2B176F] text-white rounded-md">
//           1
//         </button>

//         <button className="w-8 h-8 bg-gray-100 rounded-md">2</button>
//         <button className="w-8 h-8 bg-gray-100 rounded-md">3</button>

//         <span className="px-2 text-gray-400">...</span>

//         <button className="w-8 h-8 bg-gray-100 rounded-md">8</button>

//         <button className="text-gray-400 px-2">›</button>
//       </div>

//       <AnimatePresence>
//         {openModal && (
//           <motion.div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//             <motion.div className="bg-white rounded-xl w-[95%] max-w-[420px] max-h-[90vh] overflow-y-auto hide-scrollbar p-6">
//               <h2 className="text-lg font-semibold text-[#2B176F] mb-4">
//                 {editIndex !== null ? "Edit Event" : "Add Event"}
//               </h2>

//               <div className="space-y-3">
//                 {/* IMAGE UPLOAD */}
//                 <div
//                   onDragOver={(e) => e.preventDefault()}
//                   onDrop={(e) => {
//                     e.preventDefault();
//                     const file = e.dataTransfer.files[0];
//                     if (file) {
//                       const reader = new FileReader();
//                       reader.onload = (ev) => {
//                         setForm({
//                           ...form,
//                           img: ev.target?.result as string,
//                         });
//                       };
//                       reader.readAsDataURL(file);
//                     }
//                   }}
//                   className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-orange-400 transition"
//                 >
//                   {form.img ? (
//                     <div className="flex items-center justify-between gap-2">
//                       <img
//                         src={form.img}
//                         alt="Preview"
//                         className="w-12 h-12 object-cover rounded"
//                       />
//                       <span className="text-xs text-gray-500">Image Added</span>
//                       <button
//                         onClick={() => setForm({ ...form, img: "" })}
//                         className="text-red-500 text-xs font-medium"
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   ) : (
//                     <div>
//                       <p className="text-xs text-gray-500">
//                         Drag image or{" "}
//                         <label className="text-orange-500 cursor-pointer font-medium">
//                           click to upload
//                           <input
//                             type="file"
//                             accept="image/*"
//                             className="hidden"
//                             onChange={(e) => {
//                               const file = e.target.files?.[0];
//                               if (file) {
//                                 const reader = new FileReader();
//                                 reader.onload = (ev) => {
//                                   setForm({
//                                     ...form,
//                                     img: ev.target?.result as string,
//                                   });
//                                 };
//                                 reader.readAsDataURL(file);
//                               }
//                             }}
//                           />
//                         </label>
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {/* FORM INPUTS */}
//                 <input
//                   placeholder="Title"
//                   value={form.title}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400"
//                   onChange={(e) => setForm({ ...form, title: e.target.value })}
//                 />
//                 <input
//                   placeholder="Location"
//                   value={form.location}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400"
//                   onChange={(e) =>
//                     setForm({ ...form, location: e.target.value })
//                   }
//                 />
//                 <input
//                   placeholder="Date"
//                   value={form.date}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400"
//                   onChange={(e) => setForm({ ...form, date: e.target.value })}
//                 />

//                 <select
//                   value={form.type}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400"
//                   onChange={(e) => setForm({ ...form, type: e.target.value })}
//                 >
//                   <option value="CONFERENCE">Conference</option>
//                   <option value="SEMINAR">Seminar</option>
//                   <option value="EXHIBITION">Exhibition</option>
//                 </select>

//                 {/* COLOR PICKER */}
//                 <div className="flex gap-2">
//                   {[
//                     "bg-[#2B176F]",
//                     "bg-[#F59E0B]",
//                     "bg-[#F97316]",
//                     "bg-[#0EA5E9]",
//                     "bg-[#10B981]",
//                     "bg-[#EF4444]",
//                   ].map((color) => (
//                     <button
//                       key={color}
//                       onClick={() => setForm({ ...form, color })}
//                       className={`w-8 h-8 rounded-full ${color} ${
//                         form.color === color
//                           ? "ring-2 ring-gray-800 ring-offset-2"
//                           : ""
//                       }`}
//                     />
//                   ))}
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 mt-5">
//                 <button
//                   onClick={() => setOpenModal(false)}
//                   className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={editIndex !== null ? handleUpdate : handleAdd}
//                   className="px-4 py-2 bg-orange-500 text-white rounded-md text-sm font-medium hover:bg-orange-600 transition"
//                 >
//                   {editIndex !== null ? "Update" : "Add"}
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import {
  Search,
  Bell,
  Plus,
  MapPin,
  Calendar,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openModal, setOpenModal] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const [form, setForm] = useState({
    title: "",
    location: "",
    date: "",
    type: "Conference",
    img: "",
  });

  const [events, setEvents] = useState([
    {
      title: "Biotech Global Summit 2024",
      location: "Madurai Research Hub",
      date: "Oct 24 - 26, 2024",
      type: "Conference",
      img: "/e1.jpg",
    },
    {
      title: "Precision Medicine Workshop",
      location: "Chennai Innovation Lab",
      date: "Nov 12, 2024",
      type: "Seminar",
      img: "/e2.jpg",
    },
    {
      title: "Future of Pharma Expo",
      location: "Marina Bay Sands, Chennai",
      date: "Dec 05 - 08, 2024",
      type: "Exhibition",
      img: "/e3.jpg",
    },
    {
      title: "Molecular Research Colloquium",
      location: "Industrial Avenue, Trichy",
      date: "Jan 15, 2025",
      type: "Conference",
      img: "/e4.jpg",
    },
    {
      title: "Molecular Research Colloquium",
      location: "Industrial Avenue, Trichy",
      date: "Jan 15, 2025",
      type: "Conference",
      img: "/e4.jpg",
    },
  ]);

  // 🎨 Badge Color
  const getBadgeColor = (type: string) => {
    switch (type) {
      case "Conference":
        return "bg-[#2B176F]";
      case "Seminar":
        return "bg-[#F59E0B]";
      case "Exhibition":
        return "bg-[#F97316]";
      default:
        return "bg-gray-400";
    }
  };

  // 🔍 Filter
  const filteredEvents =
    activeFilter === "All"
      ? events
      : events.filter((e) => e.type === activeFilter);

  // 📄 Pagination
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // ➕ Add
  const handleAdd = () => {
    if (!form.title) return;
    setEvents([...events, form]);
    setForm({
      title: "",
      location: "",
      date: "",
      type: "Conference",
      img: "",
    });
    setOpenModal(false);
  };

  // ✏️ Edit
  const handleEdit = (index: number) => {
    const eventCopy = { ...events[index] };
    setForm(eventCopy);
    setEditIndex(index);
    setOpenModal(true);
  };

  // 🔄 Update
  const handleUpdate = () => {
    const updated = [...events];
    updated[editIndex!] = form;
    setEvents(updated);
    setForm({
      title: "",
      location: "",
      date: "",
      type: "Conference",
      img: "",
    });
    setEditIndex(null);
    setOpenModal(false);
  };

  // ❌ Delete
  const handleDelete = (index: number) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 bg-[#F6F7FB] min-h-screen">
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[420px]">
          <Search size={16} className="text-gray-400 mr-2" />
          <input
            placeholder="Search events, venues dates..."
            className="outline-none text-sm w-full"
          />
        </div>

        <div className="flex items-center gap-4">
          <Bell size={18} className="text-gray-500" />
          <div className="text-right">
            <p className="text-sm font-semibold text-[#2B176F]">
              Larsun Labs Admin
            </p>
            <p className="text-xs text-gray-400">Session: 4h 12m</p>
          </div>
        </div>
      </div>

      {/* TITLE */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-[4px] h-[22px] bg-orange-500"></div>
            <h1 className="text-[30px] font-bold text-[#2B176F]">Events</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage and oversee clinical breakthroughs, global seminars, and
            laboratory exhibitions across all Larsun Labs facilities.
          </p>
        </div>

        <button
          onClick={() => {
            setEditIndex(null);
            setForm({
              title: "",
              location: "",
              date: "",
              type: "Conference",
              img: "",
            });
            setOpenModal(true);
          }}
          className="bg-[#F97316] text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-orange-600 transition"
        >
          <Plus size={16} /> Add Event
        </button>
      </div>

      {/* FILTER */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-3">
          {["All", "Conference", "Seminar", "Exhibition"].map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveFilter(item);
                setCurrentPage(1);
              }}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium cursor-pointer ${
                activeFilter === item
                  ? "bg-[#2B176F] text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-400">
          Showing {filteredEvents.length} Events
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-6">
        {paginatedEvents.map((e, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-[3px] hover:shadow-lg"
          >
            <div className="relative h-[150px]">
              <Image src={e.img} alt="" fill className="object-cover" />

              <span
                className={`absolute top-3 left-3 text-[10px] px-2 py-1 text-white rounded-full ${getBadgeColor(e.type)}`}
              >
                {e.type.toUpperCase()}
              </span>
            </div>

            <div className="p-4">
              <h3 className="text-[15px] font-semibold text-[#2B176F]">
                {e.title}
              </h3>

              <div className="mt-3 text-xs text-gray-500 space-y-1">
                <p className="flex items-center gap-2">
                  <MapPin size={12} className="text-orange-500" />
                  {e.location}
                </p>
                <p className="flex items-center gap-2">
                  <Calendar size={12} className="text-orange-500" />
                  {e.date}
                </p>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white"></div>
                  <div className="w-6 h-6 bg-gray-400 rounded-full border-2 border-white"></div>
                  <div className="w-6 h-6 bg-gray-500 rounded-full border-2 border-white"></div>
                </div>

                <div className="flex gap-3 text-gray-400">
                  <Pencil
                    onClick={() => handleEdit(i)}
                    className="cursor-pointer hover:text-[#F97316]"
                    size={14}
                  />
                  <Trash2
                    onClick={() => handleDelete(i)}
                    className="cursor-pointer hover:text-red-500"
                    size={14}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end items-center gap-2 mt-8">
        <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
          ‹
        </button>

        {Array.from({
          length: Math.ceil(filteredEvents.length / itemsPerPage),
        }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded-md ${
              currentPage === i + 1 ? "bg-[#2B176F] text-white" : "bg-gray-100"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() =>
            setCurrentPage((p) =>
              Math.min(p + 1, Math.ceil(filteredEvents.length / itemsPerPage)),
            )
          }
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-10">
        {/* LEFT - FEATURED */}
        <div className="col-span-2 relative rounded-2xl overflow-hidden">
          {/* BACKGROUND IMAGE */}
          <Image
            src="/labbg.jpg" // replace with your image
            alt=""
            fill
            className="object-cover"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 to-[#2B176F]/90" />

          {/* CONTENT */}
          <div className="relative p-8 text-white">
            <p className="text-[11px] tracking-[3px] text-orange-400 mb-3 font-medium">
              FEATURED EXPANSION
            </p>

            <h2 className="text-[34px] leading-tight font-semibold mb-4">
              Trichy R&D Center <br /> Grand Opening Gala
            </h2>

            <div className="flex gap-6 text-sm opacity-90">
              <p className="flex items-center gap-2">
                📍 Industrial Avenue, Trichy
              </p>
              <p className="flex items-center gap-2">👥 100+ VIPs</p>
            </div>
          </div>
        </div>

        {/* RIGHT - ANALYTICS */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-[#2B176F] font-semibold text-[16px] mb-2">
            Event Capacity Analytics
          </h3>

          <p className="text-xs text-gray-500 mb-5 leading-relaxed">
            Registration trends for the upcoming quarter indicate a 34% increase
            in academic sector attendance.
          </p>

          {/* PROGRESS ITEMS */}
          <div className="space-y-4">
            {/* ITEM */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#2B176F] font-medium">
                  Corporate Sponsors
                </span>
                <span className="text-[#2B176F] font-medium">85%</span>
              </div>

              <div className="h-[6px] bg-gray-200 rounded-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "85%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-[5px] bg-[#2B176F] rounded-full"
                />
              </div>
            </div>

            {/* ITEM */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#2B176F] font-medium">
                  Research Fellows
                </span>
                <span className="text-[#2B176F] font-medium">62%</span>
              </div>

              <div className="h-[6px] bg-gray-200 rounded-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "62%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-[5px] bg-[#2B176F] rounded-full"
                />
              </div>
            </div>

            {/* ITEM */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#2B176F] font-medium">
                  Government Reps
                </span>
                <span className="text-[#2B176F] font-medium">41%</span>
              </div>

              <div className="h-[6px] bg-gray-200 rounded-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "41%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-[5px] bg-[#F59E0B] rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl w-[95%] max-w-[420px] max-h-[90vh] overflow-y-auto shadow-xl hide-scrollbar"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {/* HEADER */}
              <div className="bg-gradient-to-r from-[#2B176F] to-[#4B2FD1] px-6 py-4 text-white">
                <h2 className="text-lg font-semibold">
                  {editIndex !== null ? "Edit Event" : "Add Event"}
                </h2>
                <p className="text-xs opacity-80">
                  Manage your pharma events and seminars
                </p>
              </div>

              {/* BODY */}
              <div className="p-6 space-y-4">
                {/* INPUTS */}
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Event Title
                    </label>
                    <input
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="e.g., Biotech Global Summit"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Location
                    </label>
                    <input
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      placeholder="e.g., Geneva, Switzerland"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Date
                    </label>
                    <input
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      placeholder="e.g., Oct 24 - 26, 2024"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Event Type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                    >
                      <option value="Conference">Conference</option>
                      <option value="Seminar">Seminar</option>
                      <option value="Exhibition">Exhibition</option>
                    </select>
                  </div>
                </div>

                {/* IMAGE UPLOAD */}
                <div>
                  <label className="text-sm text-gray-600 font-medium block mb-2">
                    Event Image
                  </label>

                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setForm({
                            ...form,
                            img: ev.target?.result as string,
                          });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#2B176F] transition bg-gray-50"
                  >
                    <svg
                      className="w-8 h-8 text-gray-400 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 12m0 0l-4 4m4-4l-4-4"
                      />
                    </svg>
                    <span className="text-sm text-gray-600 text-center">
                      Drag & drop image here or{" "}
                      <span className="text-[#2B176F] font-medium">
                        click to browse
                      </span>
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (ev) => {
                            setForm({
                              ...form,
                              img: ev.target?.result as string,
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>

                  {/* PREVIEW */}
                  {form.img && (
                    <div className="mt-3 p-2 bg-gray-100 rounded-lg border border-gray-200 w-fit">
                      <img
                        src={form.img}
                        alt="preview"
                        className="w-24 h-24 object-cover rounded"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, img: "" }))
                        }
                        className="text-xs text-red-500 mt-2 hover:text-red-600 transition"
                      >
                        Remove Image
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
                <button
                  onClick={() => setOpenModal(false)}
                  className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={editIndex !== null ? handleUpdate : handleAdd}
                  className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition active:scale-95"
                >
                  {editIndex !== null ? "Update Event" : "Add Event"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
