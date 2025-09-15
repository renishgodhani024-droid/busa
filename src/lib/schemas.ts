"use client";

import { z } from "zod";

export const passwordSchema = z.string().min(8, { message: "Password must be at least 8 characters long." })
  .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter." })
  .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter." })
  .regex(/[0-9]/, { message: "Password must contain at least one number." })
  .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character." });

export const loginSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  password: z.string().min(1, "Password is required"),
  userType: z.enum(["student", "alumni", "admin"], {
    required_error: "You need to select a user type.",
  }),
});

const baseRegistrationSchema = {
  userId: z.string().min(3, "User ID must be at least 3 characters long."),
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Invalid email address."),
  password: passwordSchema,
  phone: z.string().min(10, "Phone number must be at least 10 digits.").regex(/^\+?[0-9\s-()]+$/, "Invalid phone number format."),
};

export const studentRegistrationSchema = z.object({
  ...baseRegistrationSchema,
  gender: z.enum(["male", "female", "other"]),
  dob: z.date({ required_error: "Date of birth is required." }),
  role: z.string().min(1, "Role is required."),
  enrollmentNumber: z.string().min(1, "Enrollment number is required."),
  branch: z.string().min(1, "Branch is required."),
  batch: z.string().min(1, "Batch is required."),
  collegeName: z.string().min(1, "College name is required."),
});

export const alumniRegistrationSchema = z.object({
  ...baseRegistrationSchema,
  gender: z.enum(["male", "female", "other"]),
  dob: z.date({ required_error: "Date of birth is required." }),
  graduationYear: z.string().min(4, "Invalid graduation year.").max(4, "Invalid graduation year."),
  degree: z.string().min(1, "Degree is required."),
  position: z.string().min(1, "Present position is required."),
  company: z.string().min(1, "Company name is required."),
  location: z.string().min(1, "Working location is required."),
  salary: z.string().regex(/^[0-9,]+$/, "Salary must be a number.").optional(),
  experience: z.string().regex(/^[0-9]+$/, "Experience must be a number in years."),
  skills: z.string().min(1, "Skills are required."),
  mentorship: z.enum(["yes", "no"]),
  collegeName: z.string().min(1, "College name is required."),
  pursuingDegree: z.enum(["yes", "no"]),
});

export const adminRegistrationSchema = z.object({
  ...baseRegistrationSchema,
  college: z.string().min(1, "College is required."),
  department: z.string().min(1, "Department is required."),
});

export const forgotPasswordSchema = z.object({
    email: z.string().email("Please enter a valid email address."),
});
