"use client";
import { getToken } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface JwtPayload {
  sub: number;
  username: string;
  role: string;
  exp: number;
  iat: number;
}

export default function DashboardHome() {
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [decoded, setDecoded] = useState<JwtPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authToken = getToken();
    
    if (!authToken) {
      router.replace('/login');
      return;
    }

    setToken(authToken);

    try {
      const decodedToken = jwtDecode<JwtPayload>(authToken);
      setDecoded(decodedToken);
      if (decodedToken?.username) setUsername(decodedToken.username);
      else setUsername("User");
    } catch (e) {
      console.error("Token decoding failed:", e);
      setUsername("User");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    router.push("/login");
  };

  if (loading) return <div className="w-full min-h-screen bg-black" />;
  if (!username || !token) return null;

  return (
    <div className="w-full min-h-screen bg-black font-sans relative overflow-hidden">
      <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-gray-900/70 shadow-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <img
              src="/cat.jpg"
              alt="Logo"
              className="w-16 h-16 rounded-full object-cover"
            />
            <h1 className="text-4xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              UI Authentication 
            </h1>
          </div>
          <Button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600/30 border border-red-500/60 text-white rounded-lg shadow-lg hover:bg-red-600/60 transition duration-300 backdrop-blur-md transform-gpu hover:scale-110"
          >
            Logout
          </Button>
        </div>
      </div>

      <section className="relative z-10 max-w-7xl mx-auto mt-48 md:mt-56 px-6 md:px-20 py-16 bg-black rounded-3xl border border-white/10 shadow-2xl">
        <div className="flex flex-col space-y-8">
          <div className="text-center md:text-left">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg mb-4">
              Welcome, {username}!
            </h1>
            <p className="text-lg sm:text-xl text-gray-300">
              You are successfully logged in. Manage your account and access your dashboard below.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-12 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Account Information</h2>
            
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="text-gray-400 font-semibold">Username:</span>
                <span className="text-white text-lg">{decoded?.username}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="text-gray-400 font-semibold">Role:</span>
                <span className="text-white text-lg">{decoded?.role}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="text-gray-400 font-semibold">Log In At (iat):</span>
                <span className="text-white text-lg">{decoded?.iat ? new Date(decoded.iat * 1000).toLocaleString() : 'N/A'}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span className="text-gray-400 font-semibold">Expires (exp):</span>
                <span className="text-white text-lg">{decoded?.exp ? new Date(decoded.exp * 1000).toLocaleString() : 'N/A'}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-start gap-2">
                <span className="text-gray-400 font-semibold">Bearer Token:</span>
                <pre className="text-white text-xs bg-black/30 p-4 rounded border border-white/10 overflow-auto max-h-32 break-all flex-1">{token}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
