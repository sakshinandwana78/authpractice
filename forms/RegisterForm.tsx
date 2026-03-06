"use client"

import { useFormik } from "formik"
import { registerSchema } from "@/lib/validators"
import { useDispatch } from "react-redux"
import { registerUser } from "@/redux/features/authSlice"
import { AppDispatch } from "@/redux/store"
import { useRouter } from "next/navigation"

export default function RegisterForm() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      const result = await dispatch(registerUser(values))

      if (registerUser.fulfilled.match(result)) {
        alert("Registration successful")
        router.push("/login")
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
      <h2 className="text-2xl font-bold text-center">Register</h2>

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
        className="w-full bg-green-600 text-white p-2 rounded"
      >
        Register
      </button>
    </form>
  )
}
