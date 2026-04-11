"use client";

import Image from "next/image";
import { Search, Bell, Plus, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const itemsPerPage = 4;
  const categories = [
    "All",
    "Cardiology",
    "Diabetology",
    "Ortho",
    "Critical Care",
    "General",
  ];

  const [products, setProducts] = useState([
    {
      name: "Cardiopress XL",
      desc: "Amlodipine 5mg + Losartan 50mg",
      category: "Cardiology",
      status: "Active",
      fdaApproved: true,
      launchType: "Existing",
      img: "/p1.jpg",
    },
    {
      name: "Glym-Met 500",
      desc: "Glimepiride 1mg + Metformin 500mg",
      category: "Diabetology",
      status: "Active",
      fdaApproved: true,
      launchType: "New",
      img: "/p2.jpg",
    },
    {
      name: "Larsun-Pip-Taz",
      desc: "Piperacillin 4g + Tazobactam 0.5g",
      category: "Critical Care",
      status: "Inactive",
      fdaApproved: false,
      launchType: "R&D",
      img: "/p3.jpg",
    },
    {
      name: "Osteo-D3 Max",
      desc: "Cholecalciferol 60,000 IU",
      category: "Ortho",
      status: "Active",
      fdaApproved: true,
      launchType: "Existing",
      img: "/p4.jpg",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    desc: "",
    category: "",
    status: "Active",
    fdaApproved: false,
    launchType: "Existing",
    img: "",
  });

  // ADD
  const handleAdd = () => {
    if (!form.name) return;

    setProducts([
      ...products,
      {
        ...form,
        status: "Active",
        img: form.img || "/p1.jpg",
      },
    ]);

    setForm({
      name: "",
      desc: "",
      category: "",
      status: "Active",
      fdaApproved: false,
      launchType: "Existing",
      img: "",
    });
    setOpenModal(false);
  };

  // EDIT
  const handleEdit = (index: number) => {
    setForm({
      name: products[index].name,
      desc: products[index].desc,
      category: products[index].category,
      status: products[index].status,
      fdaApproved: products[index].fdaApproved || false,
      launchType: products[index].launchType || "Existing",
      img: products[index].img,
    });
    setEditIndex(index);
    setOpenModal(true);
  };

  // UPDATE
  const handleUpdate = () => {
    if (editIndex === null) return;

    const updated = [...products];
    updated[editIndex] = { ...updated[editIndex], ...form };

    setProducts(updated);
    setEditIndex(null);
    setOpenModal(false);
  };

  // DELETE
  const handleDelete = (index: number) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleImageChange = (file: File) => {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        setForm((prev) => ({
          ...prev,
          img: result,
        }));
      }
    };

    reader.readAsDataURL(file);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleImageChange(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) handleImageChange(file);
  };

  return (
    <div className="p-6 bg-[#F6F7FB] min-h-screen">
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[420px]">
          <Search size={16} className="text-gray-400 mr-2" />
          <input
            placeholder="Search product or molecule name..."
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
      <div className="flex justify-between items-center mb-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-[4px] h-[22px] bg-orange-500"></div>
            <h1 className="text-[30px] font-bold text-[#2B176F]">Products</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage and monitor the Larsun Labs pharmaceutical portfolio.
          </p>
        </div>

        <button
          onClick={() => {
            setEditIndex(null);
            setForm({
              name: "",
              desc: "",
              category: "",
              status: "Active",
              fdaApproved: false,
              launchType: "Existing",
              img: "",
            });
            setOpenModal(true);
          }}
          className="bg-orange-500 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm hover:bg-orange-600 transition active:scale-95"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* FILTERS */}
      <div className="mb-6 flex gap-2 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setCurrentPage(1);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              selectedCategory === category
                ? "bg-[#2B176F] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <motion.div
        key={currentPage}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* HEADER */}
          <div className="grid grid-cols-5 px-8 py-4 text-[11px] tracking-wider text-[#2B176F] font-semibold bg-[#F5F6FA]">
            <span>IMAGE</span>
            <span>NAME</span>
            <span>CATEGORY</span>
            <span>STATUS</span>
            <span>ACTIONS</span>
          </div>

          {/* ROWS */}
          <AnimatePresence>
            {products
              .filter(
                (p) =>
                  selectedCategory === "All" || p.category === selectedCategory,
              )
              .slice(
                (currentPage - 1) * itemsPerPage,
                currentPage * itemsPerPage,
              )
              .map((p, i) => {
                const actualIndex = (currentPage - 1) * itemsPerPage + i;
                return (
                  <motion.div
                    key={`${currentPage}-${i}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-5 px-8 py-5 items-center border-t border-gray-100 hover:bg-gray-50 transition"
                  >
                    <Image
                      src={p.img}
                      alt=""
                      width={48}
                      height={48}
                      className="rounded-lg"
                    />

                    <div>
                      <p className="text-[14px] font-semibold text-[#2B176F]">
                        {p.name}
                      </p>
                      <p className="text-[12px] text-gray-400 mt-[2px]">
                        {p.desc}
                      </p>
                    </div>

                    <span className="text-[11px] bg-[#EDE9FE] text-[#5B3FD1] px-3 py-[5px] rounded-full font-medium w-fit font-semibold">
                      {p.category}
                    </span>

                    <div className="flex items-center gap-2 text-[13px]">
                      <span
                        className={`w-[6px] h-[6px] rounded-full ${
                          p.status === "Active" ? "bg-green-500" : "bg-gray-300"
                        }`}
                      ></span>
                      <span
                        className={
                          p.status === "Active"
                            ? "text-green-600 font-medium font-semibold"
                            : "text-gray-400 font-semibold"
                        }
                      >
                        {p.status}
                      </span>
                    </div>

                    <div className="flex gap-5 text-gray-400">
                      <Pencil
                        onClick={() => handleEdit(actualIndex)}
                        className="cursor-pointer hover:scale-110 transition"
                        size={16}
                      />
                      <Trash2
                        onClick={() => handleDelete(actualIndex)}
                        className="cursor-pointer hover:scale-110 transition"
                        size={16}
                      />
                    </div>
                  </motion.div>
                );
              })}
          </AnimatePresence>

          {/* FOOTER */}
          <div className="flex justify-between items-center px-8 py-5 text-[13px] text-gray-500 border-t border-gray-100">
            {(() => {
              const filteredProducts = products.filter(
                (p) =>
                  selectedCategory === "All" || p.category === selectedCategory,
              );
              return (
                <>
                  <p>
                    Showing{" "}
                    <span className="font-semibold text-[#2B176F]">
                      {filteredProducts.length > 0
                        ? (currentPage - 1) * itemsPerPage + 1
                        : 0}
                    </span>
                    -{" "}
                    <span className="font-semibold text-[#2B176F]">
                      {Math.min(
                        currentPage * itemsPerPage,
                        filteredProducts.length,
                      )}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-[#2B176F]">
                      {filteredProducts.length}
                    </span>{" "}
                    products
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="w-9 h-9 rounded-md bg-gray-100 hover:bg-gray-200 transition"
                    >
                      ‹
                    </button>

                    {Array.from({
                      length: Math.ceil(filteredProducts.length / itemsPerPage),
                    }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-9 h-9 rounded-md ${
                          currentPage === i + 1
                            ? "bg-[#2B176F] text-white scale-105"
                            : "bg-gray-100"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() =>
                        setCurrentPage((p) =>
                          Math.min(
                            p + 1,
                            Math.ceil(filteredProducts.length / itemsPerPage),
                          ),
                        )
                      }
                      className="w-9 h-9 rounded-md bg-gray-100 hover:bg-gray-200 transition"
                    >
                      ›
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </motion.div>

      {/* STATS SECTION */}
      <div className="mt-8 grid grid-cols-4 gap-4 mt-15">
        {/* Total Products */}
        <div className="bg-[#2B176F] rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium opacity-90">
              Total Products
            </span>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 3H5a2 2 0 00-2 2v4a2 2 0 002 2h4V3zm0 10H5a2 2 0 00-2 2v4a2 2 0 002 2h4v-8zm10-10h-4v8h4a2 2 0 002-2V5a2 2 0 00-2-2zm0 10h-4v8h4a2 2 0 002-2v-4a2 2 0 00-2-2z" />
            </svg>
          </div>
          <p className="text-4xl font-bold">{products.length}</p>
        </div>

        {/* FDA Approved */}
        <div className="bg-green-50 rounded-2xl p-6 border border-green-200 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">
              FDA Approved
            </span>
            <svg
              className="w-6 h-6 text-green-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M10 16.5l6.3-6.3m0 0l-2.1-2.1m2.1 2.1l2.1-2.1M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            </svg>
          </div>
          <p className="text-4xl font-bold text-[#2B176F]">
            {products.length > 0
              ? Math.round(
                  (products.filter((p) => p.fdaApproved).length /
                    products.length) *
                    100,
                )
              : 0}
            %
          </p>
        </div>

        {/* New Launches */}
        <div className="bg-orange-50 rounded-2xl p-6 border border-orange-200 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">
              New Launches
            </span>
            <svg
              className="w-6 h-6 text-orange-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11z" />
            </svg>
          </div>
          <p className="text-4xl font-bold text-[#2B176F]">
            {products.filter((p) => p.launchType === "New").length}
          </p>
        </div>

        {/* In R&D */}
        <div className="bg-orange-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium opacity-90">In R&D</span>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
            </svg>
          </div>
          <p className="text-4xl font-bold">
            {products.filter((p) => p.launchType === "R&D").length}
          </p>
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
                  {editIndex !== null ? "Edit Product" : "Add Product"}
                </h2>
                <p className="text-xs opacity-80">
                  Manage your pharmaceutical product details
                </p>
              </div>

              {/* BODY */}
              <div className="p-6 space-y-4">
                {/* INPUTS */}
                <div className="space-y-3">
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Product Name"
                    className="w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                  />

                  <input
                    value={form.desc}
                    onChange={(e) => setForm({ ...form, desc: e.target.value })}
                    placeholder="Description"
                    className="w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                  />

                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                  >
                    <option value="">Select Category</option>
                    {categories
                      .filter((cat) => cat !== "All")
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                  </select>

                  {/* STATUS TOGGLE */}
                  <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 font-medium">
                      Status
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          status:
                            prev.status === "Active" ? "Inactive" : "Active",
                        }))
                      }
                      className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors ${
                        form.status === "Active"
                          ? "bg-[#2B176F]"
                          : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          form.status === "Active"
                            ? "translate-x-5"
                            : "translate-x-1"
                        }`}
                      />
                    </button>
                    <span className="text-sm text-gray-600">
                      {form.status === "Active" ? "Active" : "Inactive"}
                    </span>
                  </div>

                  {/* FDA APPROVED TOGGLE */}
                  <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 font-medium">
                      FDA Approved
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          fdaApproved: !prev.fdaApproved,
                        }))
                      }
                      className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors ${
                        form.fdaApproved ? "bg-green-500" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          form.fdaApproved ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                    <span className="text-sm text-gray-600">
                      {form.fdaApproved ? "Approved" : "Pending"}
                    </span>
                  </div>

                  {/* LAUNCH TYPE */}
                  <div>
                    <label className="text-sm text-gray-600 font-medium block mb-2">
                      Launch Type
                    </label>
                    <select
                      value={form.launchType}
                      onChange={(e) =>
                        setForm({ ...form, launchType: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-[#2B176F]/30 outline-none"
                    >
                      <option value="Existing">Existing</option>
                      <option value="New">New</option>
                      <option value="R&D">R&D</option>
                    </select>
                  </div>
                </div>

                {/* IMAGE UPLOAD */}
                <div>
                  <p className="text-sm text-gray-500 mb-2">Upload Image</p>

                  <label
                    htmlFor="file-upload"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-[#2B176F] transition bg-gray-50"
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
                  </label>

                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  {/* PREVIEW */}
                  {form.img && (
                    <div className="mt-2 p-2 bg-gray-100 rounded-lg border border-gray-200 w-fit">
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
                        className="text-xs text-red-500 mt-1 hover:text-red-600 transition"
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
                  {editIndex !== null ? "Update Product" : "Add Product"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
