import * as Yup from "yup"

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/

// LOGIN SCHEMA
export const loginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required"),
})

// REGISTER SCHEMA
export const registerSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .matches(
      passwordRegex,
      "Password must be 8+ characters, include uppercase, lowercase & number"
    )
    .required("Password is required"),
})