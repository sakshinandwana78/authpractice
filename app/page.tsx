"use client"

import Link from "next/link"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"

export default function HomePage() {
  const { isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  )

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">
        Welcome to DevConnect
      </h1>

      <p className="text-gray-600 mb-8 text-center max-w-md">
        A simple service-based platform where developers can
        connect and share posts.
      </p>

      <div className="space-x-4">
        {!isAuthenticated ? (
          <>
            <Link
              href="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Register
            </Link>
          </>
        ) : (
          <Link
            href="/dashboard"
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            Go to Dashboard
          </Link>
        )}
      </div>
    </div>
  )
}