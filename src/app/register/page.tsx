'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { API_BASE } from '@/lib/config';
import { FormEvent } from 'react';

export default function RegisterPage() {

  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [occupation, setOccupation] = useState('');
  const [fullname, setFullname] = useState('');
  const [error, setError] = useState('');
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!username || !password || !address || !occupation || !fullname) {
      setError('All fields are required.');
      return;
    }

    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, address, occupation, fullname }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message || 'Register failed');
      return;
    }

    router.push('/login');
  }

  if (!hasMounted) return <div className="w-full min-h-screen bg-black" />;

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
        </div>
      </div>

      <section className="relative z-10 max-w-7xl mx-auto mt-48 md:mt-56 px-6 md:px-20 py-16 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex-1 flex flex-col space-y-6 text-center md:text-left">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg">
            Create an Account
          </h1>

          <p className="text-lg sm:text-xl text-gray-300">
            Start using my UI Authentication by creating a new account. Fill in the details and join us today!
          </p>
        </div>

        <div className="flex-1 flex flex-col space-y-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-12 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Register</h2>
            <form onSubmit={handleRegister} className="space-y-6">
              <Input
                placeholder="Full Name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder-gray-400 h-12 text-lg"
              />

              <Input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder-gray-400 h-12 text-lg"
              />

              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder-gray-400 h-12 text-lg"
              />

              <Input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder-gray-400 h-12 text-lg"
              />

              <Input
                type="text"
                placeholder="Occupation"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder-gray-400 h-12 text-lg"
              />

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <Button className="w-full bg-red-600/30 border border-red-500/60 text-white rounded-lg shadow-lg hover:bg-red-600/60 transition duration-300 backdrop-blur-md h-12 text-lg" type="submit">Register</Button>
            </form>

            <Button
              variant="link"
              className="mt-6 w-full text-blue-400 hover:text-blue-300 text-lg"
              onClick={() => router.push('/login')}
            >
              Back to Login
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
