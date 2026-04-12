"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  // 🔐 Temporary credentials
  const ADMIN_EMAIL = "admin@larsunlabs.com";
  const ADMIN_PASSWORD = "admin123";

  const handleLogin = () => {
    setLoading(true);

    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        toast.success("Login successful 🎉");

        // Set auth cookie to maintain session
        document.cookie = "admin-auth=true; path=/";

        // optional remember logic for additional persistence
        if (remember) {
          document.cookie = "admin-remember=true; path=/; max-age=2592000"; // 30 days
        }

        router.push("/admin/dashboard");
      } else {
        toast.error("Invalid email or password");
      }

      setLoading(false);
    }, 1200); // simulate API delay
  };

  return (
    <div className="flex min-h-screen font-sans">
      {/* LEFT */}
      <div className="w-1/2 bg-[#2B176F] text-white flex flex-col justify-center px-20">
        <div className="flex items-center gap-3 mb-12">
          <Image
            src="/logo.jpg"
            alt="Larsun Labs Logo"
            width={50}
            height={50}
            className="rounded-md shadow-sm"
          />
          <h1 className="text-lg font-semibold">Larsun Labs</h1>
        </div>

        <h2 className="text-[52px] font-semibold leading-[1.1]">
          Precision in <br />
          <span className="text-[#FF7A00] font-bold">Healthcare</span>
        </h2>

        <p className="mt-6 text-gray-300 text-[14px] max-w-sm">
          Admin access to manage products, distributors, and careers. Powered by
          the Larsun Labs Clinical Precision Framework.
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-1/2 bg-[#F3F4F6] flex items-center justify-center">
        <div className="bg-white w-[420px] p-10 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-[18px] font-semibold text-[#2B176F]">
            Admin Login
          </h2>
          <p className="text-[13px] text-gray-500 mt-1 mb-7">
            Enter your credentials to access the dashboard
          </p>

          {/* EMAIL */}
          <div className="mb-5">
            <label className="text-[11px] font-semibold text-gray-400 tracking-wider">
              CORPORATE EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@larsunlabs.com"
              className="w-full mt-2 px-4 py-3 rounded-md bg-[#F3F4F6] text-[14px] outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <div className="flex justify-between">
              <label className="text-[11px] font-semibold text-gray-400 tracking-wider">
                PASSWORD
              </label>
              <span className="text-[11px] text-[#FF7A00] cursor-pointer">
                Forgot Password?
              </span>
            </div>

            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-md bg-[#F3F4F6] text-[14px] outline-none pr-10 focus:ring-2 focus:ring-orange-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* REMEMBER ME */}
          <div className="flex items-center gap-2 mb-5">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
              className="accent-orange-500"
              title="Remember me"
              aria-label="Remember me"
            />
            <span className="text-sm text-gray-500">Remember me</span>
          </div>

          {/* BUTTON */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-[#FF7A00] hover:bg-[#e96f00] text-white py-3 rounded-md text-[14px] font-medium transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>

          <div className="mt-8 text-center text-[11px] text-gray-400">
            © LARSUN LABS ADMIN PANEL
          </div>
        </div>
      </div>
    </div>
  );
}
