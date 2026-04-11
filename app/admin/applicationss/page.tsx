"use client";

import { Search, Bell, Filter, Plus, Eye, Download } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CandidatePortal() {
  const [activeTab, setActiveTab] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [openFilterModal, setOpenFilterModal] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [errors, setErrors] = useState<any>({});
  const [filterMatch, setFilterMatch] = useState<string>("");
  const [filterRole, setFilterRole] = useState<string>("");
  const itemsPerPage = 4;

  const [form, setForm] = useState({
    title: "",
    location: "",
    department: "",
    experience: "",
    type: "Full-time",
  });

  const [postings, setPostings] = useState<any[]>([]);

  const candidates = [
    {
      name: "Elena Halloway",
      email: "e.halloway@gmail.com",
      role: "Senior Bio-Chemist",
      phone: "+91 97221 98221",
      match: "94%",
      file: "halloway_cv.pdf",
    },
    {
      name: "Julian Marek",
      email: "jmarek@gmail.com",
      role: "Lab Data Architect",
      phone: "+91 97221 98221",
      match: "82%",
      file: "marek_resume.pdf",
    },
    {
      name: "Sarah Liao",
      email: "sarah.liao@gmail.com",
      role: "Lead Chemist",
      phone: "+91 97221 98221",
      match: "96%",
      file: "cv_final_sarah.docx",
    },
    {
      name: "Marcus Wright",
      email: "m.wright@gmail.com",
      role: "Logistics Coordinator",
      phone: "+91 97221 98221",
      match: "85%",
      file: "wright_resume.pdf",
    },
  ];

  // FILTER LOGIC
  const filteredCandidates = candidates.filter((c) => {
    let matchesFilter = true;

    if (filterMatch) {
      matchesFilter = c.match === filterMatch;
    }

    if (filterRole) {
      matchesFilter =
        matchesFilter &&
        c.role.toLowerCase().includes(filterRole.toLowerCase());
    }

    return matchesFilter;
  });

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const paginatedCandidates = filteredCandidates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // VALIDATION
  const validateForm = () => {
    let newErrors: any = {};

    if (!form.title) newErrors.title = "Job title required";
    if (!form.location) newErrors.location = "Location required";
    if (!form.department) newErrors.department = "Department required";
    if (!form.experience) newErrors.experience = "Experience required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ➕ ADD POSTING
  const handleAddPosting = () => {
    if (!validateForm()) return;

    setPostings([
      ...postings,
      {
        ...form,
      },
    ]);

    setForm({
      title: "",
      location: "",
      department: "",
      experience: "",
      type: "Full-time",
    });
    setOpenModal(false);
  };

  // ✏️ EDIT OPENING
  const handleEdit = (index: number) => {
    const postingCopy = { ...postings[index] };
    setForm(postingCopy);
    setEditIndex(index);
    setOpenModal(true);
  };

  // 🔄 UPDATE
  const handleUpdate = () => {
    if (!validateForm()) return;

    const updated = [...postings];
    updated[editIndex!] = form;

    setPostings(updated);
    setForm({
      title: "",
      location: "",
      department: "",
      experience: "",
      type: "Full-time",
    });
    setEditIndex(null);
    setOpenModal(false);
  };

  return (
    <div className="p-6 bg-[#F6F7FB] min-h-screen">
      {/* TOP BAR */}
      <div className="flex justify-between mb-6">
        <div className="flex items-center bg-white px-4 py-2 rounded-md w-[420px] shadow-sm">
          <Search size={16} className="mr-2 text-gray-400" />
          <input
            placeholder="Search applications, candidates, or roles..."
            className="outline-none text-sm w-full"
          />
        </div>

        <div className="flex items-center gap-4">
          <Bell size={18} />
          <div className="text-right text-sm">
            <p className="text-[#2B176F] font-semibold">Larsun Labs Admin</p>
            <p className="text-gray-400 text-xs">Session: 4h 12m</p>
          </div>
        </div>
      </div>

      {/* TITLE */}
      <div className="flex justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-[4px] h-[22px] bg-orange-500"></div>
            <h1 className="text-[28px] font-bold text-[#2B176F]">
              Candidate Portal
            </h1>
          </div>

          <p className="text-sm text-gray-500 mt-1 max-w-[600px]">
            Review and manage inbound applications for research and
            administrative roles at Larsun Labs.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setOpenFilterModal(true)}
            className="bg-gray-100 px-4 py-2 rounded-md flex items-center gap-2 text-sm hover:bg-gray-200 transition cursor-pointer"
          >
            <Filter size={14} /> Filter
          </button>

          <button
            onClick={() => {
              setEditIndex(null);
              setForm({
                title: "",
                location: "",
                department: "",
                experience: "",
                type: "Full-time",
              });
              setErrors({});
              setOpenModal(true);
            }}
            className="bg-[#F97316] text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-orange-600 transition cursor-pointer active:scale-95"
          >
            <Plus size={14} /> Post New Role
          </button>
        </div>
      </div>

      {/* STATS (FULL WIDTH) */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex justify-between items-center mb-8">
        {/* LEFT SIDE */}
        <div>
          <p className="text-xs text-gray-400 mb-2 tracking-wide">
            ACTIVE PIPELINE
          </p>

          <h2 className="text-[36px] font-bold text-[#2B176F]">1,248</h2>

          <p className="text-xs text-gray-400 mt-1">
            +12% increase from previous quarter
          </p>
        </div>

        {/* RIGHT SIDE SMALL CARDS */}
        <div className="flex flex-col gap-3">
          <div className="bg-[#EEF2FF] px-4 py-3 rounded-lg w-[120px]">
            <p className="text-[10px] text-gray-400">NEW TODAY</p>
            <p className="text-lg font-semibold text-[#2B176F]">24</p>
          </div>

          <div className="bg-[#FFF7ED] px-4 py-3 rounded-lg w-[120px]">
            <p className="text-[10px] text-gray-400">INTERVIEWS</p>
            <p className="text-lg font-semibold text-[#2B176F]">8</p>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-5">
          <h3 className="text-[#2B176F] font-semibold">Recent Applications</h3>

          <div className="bg-gray-100 rounded-lg p-1 flex gap-1 text-sm">
            {["All", "Pending", "Screened"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-md transition ${
                  activeTab === tab
                    ? "bg-white shadow text-[#2B176F]"
                    : "text-gray-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* TABLE HEAD */}
        <div className="grid grid-cols-6 px-6 pb-3 text-[11px] text-gray-550 font-semibold tracking-wide">
          <span>CANDIDATE</span>
          <span>APPLIED ROLE</span>
          <span>PHONE</span>
          <span>MATCH</span>
          <span>RESUME</span>
          <span className="text-right">ACTIONS</span>
        </div>

        {/* ROWS */}
        {paginatedCandidates.map((c, i) => (
          <div
            key={i}
            className="grid grid-cols-6 px-6 py-5 items-center border-t border-gray-200 hover:bg-gray-50 transition"
          >
            {/* CANDIDATE */}
            <div>
              <p className="font-semibold text-[#2B176F] text-sm">{c.name}</p>
              <p className="text-xs text-gray-400">{c.email}</p>
            </div>

            {/* ROLE */}
            <div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  i === 0 || i === 2
                    ? "bg-[#EDE9FE] text-[#6D28D9] font-semibold"
                    : "bg-gray-100 text-gray-600 font-semibold"
                }`}
              >
                {c.role}
              </span>
            </div>

            {/* PHONE */}
            <div className="text-sm text-gray-600 font-semibold">{c.phone}</div>

            {/* MATCH */}
            <div>
              <span
                className={`px-2 py-1 rounded-md text-xs font-medium ${
                  c.match === "94%" || c.match === "96%"
                    ? "bg-green-100 text-green-600 font-semibold"
                    : c.match === "82%"
                      ? "bg-orange-100 text-orange-500 font-semibold"
                      : "bg-gray-200 text-gray-500 font-semibold"
                }`}
              >
                ● {c.match}
              </span>
            </div>

            {/* RESUME */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              📄 {c.file}
            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-4 text-gray-400">
              <Eye
                size={18}
                className="cursor-pointer hover:text-[#2B176F] hover:scale-110 transition-all duration-200"
              />
              <Download
                size={18}
                className="cursor-pointer hover:text-[#2B176F] hover:scale-110 transition-all duration-200"
              />
            </div>
          </div>
        ))}

        {/* FOOTER */}
        <div className="flex justify-between items-center px-6 py-4 text-xs text-gray-400 border-t border-gray-200">
          <p>
            Showing {(currentPage - 1) * itemsPerPage + 1} -{" "}
            {Math.min(currentPage * itemsPerPage, filteredCandidates.length)} of{" "}
            {filteredCandidates.length} candidates
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="cursor-pointer hover:text-[#2B176F] disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-md transition ${
                  currentPage === i + 1
                    ? "bg-[#2B176F] text-white"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="cursor-pointer hover:text-[#2B176F] disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              ›
            </button>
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
                  {editIndex !== null ? "Edit Job Posting" : "Post New Role"}
                </h2>
                <p className="text-xs opacity-80">
                  Create and manage new job openings
                </p>
              </div>

              {/* BODY */}
              <div className="p-6 space-y-4">
                {/* INPUTS */}
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Job Title
                    </label>
                    <input
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="e.g., Senior Clinical Researcher"
                      className={`w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none ${
                        errors.title ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.title && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Department
                    </label>
                    <input
                      value={form.department}
                      onChange={(e) =>
                        setForm({ ...form, department: e.target.value })
                      }
                      placeholder="e.g., Research, Operations"
                      className={`w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none ${
                        errors.department ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.department && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.department}
                      </p>
                    )}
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
                      className={`w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none ${
                        errors.location ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.location && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Experience Required
                    </label>
                    <input
                      value={form.experience}
                      onChange={(e) =>
                        setForm({ ...form, experience: e.target.value })
                      }
                      placeholder="e.g., 5+ Years"
                      className={`w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none ${
                        errors.experience ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.experience && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.experience}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-1">
                      Employment Type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Temporary">Temporary</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
                <button
                  onClick={() => {
                    setOpenModal(false);
                    setErrors({});
                    setForm({
                      title: "",
                      location: "",
                      department: "",
                      experience: "",
                      type: "Full-time",
                    });
                    setEditIndex(null);
                  }}
                  className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={editIndex !== null ? handleUpdate : handleAddPosting}
                  className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition active:scale-95"
                >
                  {editIndex !== null ? "Update" : "Post Role"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FILTER MODAL */}
      <AnimatePresence>
        {openFilterModal && (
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
              className="bg-white rounded-2xl w-[95%] max-w-[380px] shadow-xl"
            >
              {/* HEADER */}
              <div className="bg-gradient-to-r from-[#2B176F] to-[#4B2FD1] px-6 py-4 text-white">
                <h2 className="text-lg font-semibold">Filter Candidates</h2>
                <p className="text-xs opacity-80">
                  Refine your candidate search
                </p>
              </div>

              {/* BODY */}
              <div className="p-6 space-y-4">
                {/* MATCH FILTER */}
                <div>
                  <label className="text-sm text-gray-600 font-medium block mb-2">
                    Match Score
                  </label>
                  <div className="space-y-2">
                    {["94%", "96%", "85%", "82%"].map((match) => (
                      <button
                        key={match}
                        onClick={() => {
                          setFilterMatch(filterMatch === match ? "" : match);
                          setCurrentPage(1);
                        }}
                        className={`w-full text-left px-4 py-2 rounded-lg border transition ${
                          filterMatch === match
                            ? "bg-[#2B176F] text-white border-[#2B176F]"
                            : "border-gray-200 text-gray-700 hover:border-gray-300"
                        }`}
                      >
                        {match}
                      </button>
                    ))}
                  </div>
                </div>

                {/* ROLE FILTER */}
                <div>
                  <label className="text-sm text-gray-600 font-medium block mb-2">
                    Search Role
                  </label>
                  <input
                    value={filterRole}
                    onChange={(e) => {
                      setFilterRole(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="e.g., Chemist, Chief..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                  />
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
                <button
                  onClick={() => {
                    setOpenFilterModal(false);
                    setFilterMatch("");
                    setFilterRole("");
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Clear
                </button>

                <button
                  onClick={() => setOpenFilterModal(false)}
                  className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition active:scale-95"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
