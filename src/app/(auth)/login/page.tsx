import LoginForm from "@/features/auth/presentation/LoginForm";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#F3F6FB]">
      <div className="md:hidden w-full px-6 py-4 flex items-center justify-center bg-black text-white">
        <h1 className="text-lg font-semibold tracking-wide">CLAT Prep</h1>
      </div>

      {/* LEFT PANEL */}
      <div className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md bg-white/90 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-gray-200">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Welcome Back</h1>
          <p className="text-sm text-gray-500 mb-6">
            Sign in with your account or continue with Google.
          </p>

          <LoginForm />

          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-blue-600 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="relative hidden md:flex items-center justify-center bg-black">
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-xl" />

        {/* Illustration + Text */}
        <div className="relative z-10 px-16">
          <h2 className="text-5xl font-extrabold text-white leading-tight drop-shadow-md mb-4">
            Level Up Your  
            <br /> CLAT/ AILET/ LSAT Preparation
          </h2>

          <p className="text-gray-200 text-sm max-w-sm leading-relaxed">
            Track progress, practice smarter, and stay ahead with a personalized dashboard built just for you.
          </p>

          {/* Aesthetic glow */}
          <div className="absolute -bottom-16 -right-10 h-40 w-40 bg-white/20 blur-3xl rounded-full"></div>
          <div className="absolute top-16 -left-10 h-32 w-32 bg-indigo-400/30 blur-2xl rounded-full"></div>
        </div>
      </div>

    </div>
  );
};

export default LoginPage;
