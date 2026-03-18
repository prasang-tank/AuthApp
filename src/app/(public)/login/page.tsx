"use client"

import { useSession, signIn, signOut } from "next-auth/react"

export default function LoginPage() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-500">
      <div className="bg-black p-8 rounded-lg  shadow-md w-90 text-center">
        <h1 className=" text-2xl font-bold underline underline-offset-2  mb-6">Login to your Account</h1>
        <button  onClick={()=> signIn("google",{
            redirect:false,
            callbackUrl:"/dashboard"
        })} className="bg-gray-600 w-full text-white py-2 rounded-md hover:bg-indigo-500 transition  ">
          Sign in with Google
        </button>

        
      </div>
    </div>
  );
}
