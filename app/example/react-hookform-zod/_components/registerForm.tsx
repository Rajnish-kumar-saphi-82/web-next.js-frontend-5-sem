"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { registerSchema, RegisterFormData } from "./schema";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "default@example.com",
      password: "",
    },
  });

  //     export const registerSchema = z.object({
  //     email: z.email("Invalid email address"),
  //     firstName: z.string("First name is required"),
  //     lastName: z.string("Last name is required"),
  //     username: z.string("Username is required")
  //     .min(3, "Username must be at least 3 characters"),
  //     password: z.string("Password is required")
  //     .min(6, "Password must be at least 6 characters"),
  //     confirmPassword: z.string("Confirm Password is required")
  // }).refine((data) => data.password === data.confirmPassword, {
  //     message: "Passwords do not match",
  //     path: ["confirmPassword"]
  // });
  const onSubmit = (data: RegisterFormData) => {
    alert(
      `Email: ${data.email},firstName:${data.firstName},lastName: ${data.lastName}, username:${data.username} Password: ${data.password} confirmPassword: ${data.confirmPassword}`,
    );
  };
  return (
    <div>
      <h1>Login Form with Zod Validation</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <p>Email</p>
        <input
          type="email"
          className="border p-2 rounded"
          {...register("email")}
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        <p>Email</p>
        <input
          type="text"
          className="border p-2 rounded"
          {...register("firstName")}
        />
        {errors.firstName && (
          <p className="text-red-500">{errors.firstName.message}</p>
        )}

        <input
          type="text"
          className="border p-2 rounded"
          {...register("lastName")}
        />
        {errors.lastName && (
          <p className="text-red-500">{errors.lastName.message}</p>
        )}

        <input
          type="text"
          className="border p-2 rounded"
          {...register("username")}
        />
        {errors.username && (
          <p className="text-red-500">{errors.username.message}</p>
        )}
        <p>Password</p>
        <input
          type="password"
          className="border p-2 rounded"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}

        <p>Password</p>
        <input
          type="confirmPassword"
          className="border p-2 rounded"
          {...register("password")}
        />
        {errors.confirmPassword && (
          <p className="text-red-500">{errors.confirmPassword.message}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
