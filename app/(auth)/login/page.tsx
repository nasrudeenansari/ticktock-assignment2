import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/timesheets");

  return (
    <div className="min-h-screen flex">
      {/* Left — form panel */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 bg-white">
        <div className="w-full max-w-xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            Welcome back
          </h1>
          <LoginForm />
        </div>
      </div>

      {/* Right — brand panel */}
      <div className="hidden lg:flex flex-1 bg-blue-600 flex-col justify-center px-16 py-12">
        <div className="max-w-xl">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">
            ticktock
          </h2>
          <p className="text-blue-100 text-base leading-relaxed">
            Introducing ticktock, our cutting-edge timesheet web application
            designed to revolutionize how you manage employee work hours. With
            ticktock, you can effortlessly track and monitor employee attendance
            and productivity from anywhere, anytime, using any
            internet-connected device.
          </p>
        </div>
      </div>
    </div>
  );
}
