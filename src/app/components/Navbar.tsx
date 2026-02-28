"use client";


import Link from "next/link";
export default function Navbar() {
  
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white">
      {/* left side logo */}
      <Link href="/" className="text-xl font-bold">
        MyAuth
      </Link>

      {/* right side login button */}
      <div className="space-x-4">
        <Link
          href="/login"
          className=" bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-blue-400 transition"
        >
          Login
        </Link>

        
       
      </div>
    </nav>
  );
}
