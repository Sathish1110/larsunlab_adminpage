"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  Plus,
  ChevronDown,
  MapPin,
  User,
  Phone,
  Mail,
  MapPinned,
  Pencil,
  Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DistributorsPage() {
  const [openRegion, setOpenRegion] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    person: "",
    phone: "",
    email: "",
    address: "",
  });

  const [regions, setRegions] = useState([
    {
      name: "Trichy Region",
      key: "Trichy",
      distributors: [
        {
          name: "Sri Vinayaka Pharma",
          person: "Mr. Kumar",
          phone: "+91 98765 43210",
          email: "contact@vinayakapharma.com",
          address: "12, Hospital Road, Trichy - 620018",
        },
        {
          name: "Cavery Medical Agencies",
          person: "Mr. Selvam",
          phone: "+91 98421 11223",
          email: "info@caverymedical.in",
          address: "45/A, Cantonment Area, Trichy - 620001",
        },
        {
          name: "Trichy Drug House",
          person: "Mr. Arul Raj",
          phone: "+91 94433 88776",
          email: "sales@tdh.com",
          address: "20, Gandhi Market Road, Trichy - 620008",
        },
      ],
    },
    { name: "Chennai Region", key: "Chennai", distributors: [] },
    { name: "Coimbatore Region", key: "Coimbatore", distributors: [] },
    { name: "Madurai Region", key: "Madurai", distributors: [] },
  ]);

  // ================= ADD =================
  const handleAdd = () => {
    if (!form.name) return;

    const updated = regions.map((r) =>
      r.key === selectedRegion
        ? { ...r, distributors: [...r.distributors, form] }
        : r,
    );

    setRegions(updated);
    setForm({
      name: "",
      person: "",
      phone: "",
      email: "",
      address: "",
    });
    setOpenModal(false);
  };

  // ================= EDIT =================
  const handleEdit = (regionKey: string, index: number) => {
    const region = regions.find((r) => r.key === regionKey)!;
    const distributorCopy = { ...region.distributors[index] };
    setForm(distributorCopy);
    setSelectedRegion(regionKey);
    setEditIndex(index);
    setOpenModal(true);
  };

  // ================= UPDATE =================
  const handleUpdate = () => {
    const updated = regions.map((r) => {
      if (r.key === selectedRegion) {
        const newList = [...r.distributors];
        newList[editIndex!] = form;
        return { ...r, distributors: newList };
      }
      return r;
    });

    setRegions(updated);
    setForm({
      name: "",
      person: "",
      phone: "",
      email: "",
      address: "",
    });
    setEditIndex(null);
    setOpenModal(false);
  };

  // ================= DELETE =================
  const handleDelete = (regionKey: string, index: number) => {
    const updated = regions.map((r) =>
      r.key === regionKey
        ? {
            ...r,
            distributors: r.distributors.filter((_, i) => i !== index),
          }
        : r,
    );

    setRegions(updated);
  };

  return (
    <div className="p-6 bg-[#F6F7FB] min-h-screen">
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[420px]">
          <Search size={16} className="text-gray-400 mr-2" />
          <input
            placeholder="Search distributors, region, contacts..."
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-[4px] h-[22px] bg-orange-500"></div>
            <h1 className="text-[30px] font-bold text-[#2B176F]">
              Distributors
            </h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage and organize regional distribution partners across Tamil
            Nadu.
          </p>
        </div>

        <button
          onClick={() => {
            setForm({
              name: "",
              person: "",
              phone: "",
              email: "",
              address: "",
            });
            setEditIndex(null);
            setOpenModal(true);
          }}
          className="bg-[#F97316] text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-orange-600 transition"
        >
          <Plus size={16} /> Add Distributor
        </button>
      </div>

      {/* REGIONS */}
      <div className="space-y-4">
        {regions.map((region) => (
          <div key={region.key} className="bg-white rounded-xl border">
            {/* HEADER */}
            <div
              onClick={() =>
                setOpenRegion(openRegion === region.key ? "" : region.key)
              }
              className="flex justify-between items-center px-5 py-4 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#F3F4F6] p-2 rounded-md">
                  <MapPin size={16} className="text-orange-500" />
                </div>
                <div>
                  <p className="font-semibold text-[#2B176F]">{region.name}</p>
                  <p className="text-xs text-gray-400">
                    {region.distributors.length} active distributors
                  </p>
                </div>
              </div>

              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ease-in-out ${
                  openRegion === region.key ? "rotate-180" : ""
                }`}
              />
            </div>

            {/* CONTENT */}
            <AnimatePresence mode="wait">
              {openRegion === region.key && (
                <motion.div
                  key={region.key}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="px-5 pb-5"
                >
                  {/* STAGGER CONTAINER */}
                  <motion.div
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={{
                      hidden: {},
                      show: {
                        transition: {
                          staggerChildren: 0.08,
                        },
                      },
                    }}
                    className="grid grid-cols-3 gap-4"
                  >
                    {region.distributors.length === 0 ? (
                      <div className="col-span-3 flex items-center justify-center h-full min-h-[220px] w-full">
                        <div className="flex flex-col items-center text-center text-gray-400">
                          <MapPin size={28} className="mb-2 opacity-40" />

                          <p className="text-sm font-medium">
                            No distributors found
                          </p>

                          <p className="text-xs mt-1">
                            Add a distributor to this region
                          </p>
                        </div>
                      </div>
                    ) : (
                      region.distributors.map((d, i) => (
                        <motion.div
                          key={i}
                          variants={{
                            hidden: { opacity: 0, y: 10 },
                            show: { opacity: 1, y: 0 },
                          }}
                          transition={{ duration: 0.25 }}
                          className="border rounded-xl p-4 relative bg-white
              transition-all duration-200 ease-out
              hover:shadow-md hover:-translate-y-[2px]"
                        >
                          {/* ACTIONS */}
                          <div className="absolute right-3 top-3 flex gap-2 text-gray-400">
                            <Pencil
                              size={14}
                              className="cursor-pointer hover:scale-110 transition"
                              onClick={() => handleEdit(region.key, i)}
                            />
                            <Trash2
                              size={14}
                              className="cursor-pointer text-red-400 hover:scale-110 transition"
                              onClick={() => handleDelete(region.key, i)}
                            />
                          </div>

                          <p className="font-semibold text-[#2B176F] mb-2">
                            {d.name}
                          </p>

                          <div className="space-y-1 text-sm text-gray-600">
                            <p className="flex items-center gap-2">
                              <User size={14} className="text-orange-500" />{" "}
                              {d.person}
                            </p>
                            <p className="flex items-center gap-2">
                              <Phone size={14} className="text-orange-500" />{" "}
                              {d.phone}
                            </p>
                            <p className="flex items-center gap-2">
                              <Mail size={14} className="text-orange-500" />{" "}
                              {d.email}
                            </p>
                            <p className="flex items-start gap-2">
                              <MapPinned
                                size={14}
                                className="text-orange-500"
                              />{" "}
                              {d.address}
                            </p>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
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
                  {editIndex !== null ? "Edit Distributor" : "Add Distributor"}
                </h2>
                <p className="text-xs opacity-80">
                  Manage your distribution network partners
                </p>
              </div>

              {/* BODY */}
              <div className="p-6 space-y-4">
                {/* REGION SELECT */}
                <div>
                  <label className="text-sm text-gray-600 font-medium block mb-1">
                    Region
                  </label>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                  >
                    {regions.map((r) => (
                      <option key={r.key} value={r.key}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* INPUTS */}
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Company Name
                    </label>
                    <input
                      placeholder="e.g., Sri Vinayaka Pharma"
                      value={form.name}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Contact Person
                    </label>
                    <input
                      placeholder="e.g., Mr. Kumar"
                      value={form.person}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                      onChange={(e) =>
                        setForm({ ...form, person: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Phone
                    </label>
                    <input
                      placeholder="e.g., +91 98765 43210"
                      value={form.phone}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Email
                    </label>
                    <input
                      placeholder="e.g., contact@company.com"
                      value={form.email}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Address
                    </label>
                    <textarea
                      placeholder="e.g., 12, Hospital Road, Trichy - 620018"
                      value={form.address}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none resize-none"
                      rows={3}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                    />
                  </div>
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
                  {editIndex !== null ? "Update" : "Add"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
