import { Metadata } from "next";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create Account - Hosty Cloud Hosting",
  description:
    "Sign up for Hosty and get started with lightning-fast cloud hosting. Free trial available with all features.",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 via-white to-blue-50 flex items-center justify-center px-4 py-12">
      <RegisterForm />
    </main>
  );
}
