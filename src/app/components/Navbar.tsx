"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";


export default function Navbar() {
  const { data: session } = useSession();

  // console.log("Session", session);

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white">
      {/* left side logo */}
      <Link href="/" className="text-xl font-bold">
        MyAuth
      </Link>
     

      <div className=" flex justify-between gap-3 items-center">
        
        {/* right side login button */}
        <div className="space-x-4">
          {session ? (
            <Link
              href={"/"}
              onClick={() => signOut()}
              className=" bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-blue-400 transition"
            >
              Logout
            </Link>
          ) : (
            <Link
              href="/login"
              className=" bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-blue-400 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
