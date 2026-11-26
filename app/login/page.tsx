import { LoginForm } from "@/app/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Sign In to Dashboard
        </h1>
        <LoginForm />
      </div>
    </main>
  );
}
