"use client";

import {
  Search,
  Bell,
  Plus,
  MapPin,
  Clock,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CareersPage() {
  const [jobs, setJobs] = useState([
    {
      title: "Senior Clinical Researcher",
      location: "Geneva, Switzerland",
      exp: "8+ Years Exp",
      type: "Full-time",
      status: "ACTIVE",
    },
    {
      title: "Lab Quality Assurance Lead",
      location: "Cambridge, MA",
      exp: "5+ Years Exp",
      type: "Full-time",
      status: "ACTIVE",
    },
    {
      title: "Biostatistician",
      location: "Remote, EU",
      exp: "3+ Years Exp",
      type: "Full-time",
      status: "DRAFT",
    },
    {
      title: "Chief Medical Liaison",
      location: "London, UK",
      exp: "12+ Years Exp",
      type: "Full-time",
      status: "ACTIVE",
    },
    {
      title: "Chief Medical Liaison",
      location: "Chennai, IN",
      exp: "11+ Years Exp",
      type: "Full-time",
      status: "ACTIVE",
    },
  ]);

  const [openModal, setOpenModal] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [form, setForm] = useState({
    title: "",
    location: "",
    exp: "",
    type: "Full-time",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const paginatedJobs = jobs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // ➕ ADD
  const handleAddJob = () => {
    if (!validateForm()) return;

    setJobs([
      ...jobs,
      {
        ...form,
        status: "ACTIVE",
      },
    ]);

    setForm({
      title: "",
      location: "",
      exp: "",
      type: "Full-time",
    });
    setOpenModal(false);
  };

  // ✏️ EDIT OPEN
  const handleEdit = (index: number) => {
    const jobCopy = { ...jobs[index] };
    setForm(jobCopy);
    setEditIndex(index);
    setOpenModal(true);
  };

  // 🔄 UPDATE
  const handleUpdate = () => {
    if (!validateForm()) return;

    const updated = [...jobs];
    updated[editIndex!] = {
      ...form,
      status: jobs[editIndex!].status,
    };

    setJobs(updated);
    setForm({
      title: "",
      location: "",
      exp: "",
      type: "Full-time",
    });
    setEditIndex(null);
    setOpenModal(false);
  };

  // ❌ DELETE
  const handleDelete = (index: number) => {
    setJobs(jobs.filter((_, i) => i !== index));
  };

  // 🔁 TOGGLE STATUS
  const toggleStatus = (index: number) => {
    const updated = [...jobs];
    updated[index].status =
      updated[index].status === "ACTIVE" ? "DRAFT" : "ACTIVE";
    setJobs(updated);
  };

  const [errors, setErrors] = useState<any>({});
  const [resume, setResume] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [toast, setToast] = useState("");

  const validateForm = () => {
    let newErrors: any = {};

    if (!form.title) newErrors.title = "Job title required";
    if (!form.location) newErrors.location = "Location required";
    if (!form.exp) newErrors.exp = "Experience required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className="p-6 bg-[#F6F7FB] min-h-screen">
      {/* TOP */}
      <div className="flex justify-between mb-6">
        <div className="flex items-center bg-white px-4 py-2 rounded-md w-[420px] shadow-sm">
          <Search size={16} className="mr-2 text-gray-400" />
          <input
            className="outline-none text-sm w-full"
            placeholder="Search roles, locations..."
          />
        </div>

        <div className="flex gap-3 items-center">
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
            <h1 className="text-[30px] font-bold text-[#2B176F]">Careers</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage your global workforce expansion. Create, edit, and track job
            postings.
          </p>
        </div>

        <button
          onClick={() => {
            setEditIndex(null);
            setForm({
              title: "",
              location: "",
              exp: "",
              type: "Full-time",
            });
            setErrors({});
            setOpenModal(true);
          }}
          className="bg-[#F97316] text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-orange-600 transition"
        >
          <Plus size={16} /> Add Job
        </button>
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-6">
        {/* LEFT */}
        <div className="space-y-4">
          <div className="bg-[#2B176F] text-white rounded-2xl p-5">
            <p className="text-sm opacity-80">Total Active Listings</p>
            <h2 className="text-[34px] font-bold mt-2">{jobs.length}</h2>
            <p className="text-xs text-green-300 mt-2">+4 this month</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <h3 className="text-[12px] font-semibold mb-4 text-[#2B176F] tracking-wide">
              QUICK FILTERS
            </h3>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Clinical Research</span>
                <span>12</span>
              </div>
              <div className="flex justify-between">
                <span>Laboratory Tech</span>
                <span>8</span>
              </div>
              <div className="flex justify-between">
                <span>Admin & Ops</span>
                <span>4</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-4">
          {paginatedJobs.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl px-5 py-4 flex justify-between items-center border border-gray-100 hover:shadow-sm transition"
            >
              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-lg bg-[#F1F2F6] flex items-center justify-center">
                  🧪
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold text-[#2B176F]">
                    {job.title}
                  </h3>

                  <div className="flex gap-4 text-xs text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {job.location}
                    </span>
                    <span>{job.exp}</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {job.type}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[11px] px-2.5 py-[3px] rounded-full ml-3 ${
                    job.status === "ACTIVE"
                      ? "bg-green-100 text-green-600 font-semibold"
                      : "bg-gray-200 text-gray-500 font-semibold"
                  }`}
                >
                  {job.status}
                </span>
              </div>

              <div className="flex items-center gap-6">
                {/* ICONS */}
                <div className="flex gap-4 text-gray-400">
                  <Pencil
                    onClick={() => handleEdit(i)}
                    className="cursor-pointer hover:text-[#2B176F]"
                    size={16}
                  />
                  <Trash2
                    onClick={() => handleDelete(i)}
                    className="cursor-pointer hover:text-red-500"
                    size={16}
                  />
                </div>

                {/* PUBLISH + TOGGLE */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#2B176F]">
                    {job.status === "ACTIVE" ? "Unpublish" : "Publish"}
                  </span>

                  {/* TOGGLE SWITCH */}
                  <div
                    onClick={() => toggleStatus(i)}
                    className={`w-10 h-5 flex items-center rounded-full p-[2px] cursor-pointer transition ${
                      job.status === "ACTIVE" ? "bg-[#2B176F]" : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                        job.status === "ACTIVE"
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* PAGINATION */}
          <div className="flex justify-between items-center pt-4">
            <p className="text-xs text-gray-400">
              Showing {paginatedJobs.length} of {jobs.length} listings
            </p>

            <div className="flex items-center gap-2">
              {/* LEFT ARROW */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
              >
                ‹
              </button>

              {/* PAGE NUMBERS */}
              {Array.from({
                length: Math.ceil(jobs.length / itemsPerPage),
              }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-md text-sm ${
                    currentPage === i + 1
                      ? "bg-[#2B176F] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              {/* RIGHT ARROW */}
              <button
                onClick={() =>
                  setCurrentPage((p) =>
                    Math.min(p + 1, Math.ceil(jobs.length / itemsPerPage)),
                  )
                }
                className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
              >
                ›
              </button>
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
                  {editIndex !== null ? "Edit Job" : "Add Job"}
                </h2>
                <p className="text-xs opacity-80">
                  Manage your job postings and requirements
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
                      value={form.exp}
                      onChange={(e) =>
                        setForm({ ...form, exp: e.target.value })
                      }
                      placeholder="e.g., 8+ Years Exp"
                      className={`w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none ${
                        errors.exp ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {errors.exp && (
                      <p className="text-xs text-red-500 mt-1">{errors.exp}</p>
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
                  }}
                  className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={editIndex !== null ? handleUpdate : handleAddJob}
                  className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition active:scale-95"
                >
                  {editIndex !== null ? "Update Job" : "Add Job"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OPTIMIZATION SECTION */}
      <div className="mt-12 bg-gradient-to-r from-[#E8E4F3] to-[#F0E8FA] rounded-2xl p-8 border border-[#D4C5E8]">
        <h2 className="text-2xl font-bold text-[#2B176F] mb-3">
          Optimizing Your Pipeline
        </h2>
        <p className="text-sm text-gray-700 mb-6 max-w-[600px]">
          Need to hire faster? Our AI-driven candidate matching system analyzes
          clinical credentials against your specific role requirements in
          seconds.
        </p>
        <button className="bg-[#2B176F] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#1f0f54] transition active:scale-95">
          Enable Faster-Screening
        </button>
      </div>
    </div>
  );
}
