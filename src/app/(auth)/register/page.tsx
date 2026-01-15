import RegisterForm from "@/features/auth/presentation/RegisterForm";
import Link from "next/link";

const RegisterPage = () => {
    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            <div className="md:hidden w-full px-6 py-4 flex items-center justify-center bg-black text-white">
                <h1 className="text-lg font-semibold tracking-wide">CLAT Prep</h1>
            </div>
            <div className="flex items-center justify-center p-8 bg-background">
                <div className="w-full max-w-md">
                    <h1 className="text-2xl font-semibold mb-2">Create an account</h1>
                    <p className="text-sm text-muted-foreground mb-6">
                        Sign up with your details or continue with Google.
                    </p>
                    <RegisterForm />
                    <p className="mt-4 text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/login" className="font-medium text-primary hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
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

export default RegisterPage;