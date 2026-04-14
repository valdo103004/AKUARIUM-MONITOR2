"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (user === "admin" && pass === "123") {
      router.push("/dashboard");
    } else {
      alert("Login gagal");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-950">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-xl w-80">
        <h1 className="text-2xl font-bold text-blue-400 mb-4 text-center">
          Login Akuarium
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="border border-slate-600 bg-slate-700 text-white w-full p-2 mb-3 rounded"
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border border-slate-600 bg-slate-700 text-white w-full p-2 mb-3 rounded"
          onChange={(e) => setPass(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}