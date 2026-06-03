import { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Login to Hosty - Cloud Hosting Platform",
  description:
    "Login to your Hosty account to manage your cloud hosting services, domains, and more.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 via-white to-blue-50 flex items-center justify-center px-4 py-20">
      <LoginForm />
    </main>
  );
}
