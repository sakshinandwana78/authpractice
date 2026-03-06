"use client"

import { useFormik } from "formik"
import { loginSchema } from "@/lib/validators"
import { useDispatch } from "react-redux"
import { loginUser } from "@/redux/features/authSlice"
import { AppDispatch } from "@/redux/store"
import { useRouter } from "next/navigation"

export default function LoginForm() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      const result = await dispatch(loginUser(values))

      if (loginUser.fulfilled.match(result)) {
        alert("Login successful")
        router.push("/dashboard")
      } else {
        alert(result.payload)
      }
    },
  })

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="max-w-md mx-auto mt-10 p-10 space-y-4 border rounded-lg"
    >
      <h2 className="text-2xl font-bold text-center">Login</h2>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={formik.handleChange}
          value={formik.values.email}
          className="w-full border p-2 rounded"
        />
        {formik.errors.email && (
          <p className="text-red-500 text-sm">{formik.errors.email}</p>
        )}
      </div>

      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={formik.handleChange}
          value={formik.values.password}
          className="w-full border p-2 rounded"
        />
        {formik.errors.password && (
          <p className="text-red-500 text-sm">{formik.errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded"
      >
        Login
      </button>
    </form>
  )
}
