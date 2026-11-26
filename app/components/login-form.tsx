"use client";

import { signIn } from "next-auth/react";
import { useState, type FormEvent } from "react";

export function LoginForm() {
  const [errorMessage, setErrorMessage] = useState<string>();
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(undefined);
    setIsPending(true);

    try {
      const formData = new FormData(event.currentTarget);
      const result = await signIn("credentials", {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        redirect: false,
        redirectTo: "/dashboard",
      });

      if (!result || result.error) {
        setErrorMessage(
          result?.error === "CredentialsSignin"
            ? "Invalid email or password."
            : "Unable to sign in. Please try again.",
        );
        return;
      }

      window.location.assign(result.url ?? "/dashboard");
    } catch (error) {
      console.error("Sign-in failed:", error);
      setErrorMessage("Unable to sign in. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          minLength={6}
          required
          className="w-full border p-2 rounded"
        />
      </div>
      <button
        disabled={isPending}
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded"
      >
        {isPending ? "Signing in..." : "Sign In"}
      </button>
      {errorMessage && (
        <p role="alert" className="text-red-500 text-sm">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
