import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-20 px-4 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] translate-x-1/2 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <div className="w-12 h-12 rounded bg-gradient-to-br from-accent to-primary flex items-center justify-center mx-auto transform rotate-3">
              <span className="text-white font-bold text-2xl leading-none">B</span>
            </div>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            {isLogin ? "Welcome back" : "Create an account"}
          </h1>
          <p className="text-muted-foreground">
            {isLogin ? "Enter your credentials to access your dashboard." : "Join us to request and manage premium services."}
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
          <div className="flex border-b border-border">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-4 text-sm font-semibold transition-colors relative ${isLogin ? 'text-white' : 'text-muted-foreground hover:text-white'}`}
            >
              Log In
              {isLogin && <motion.div layoutId="authTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-4 text-sm font-semibold transition-colors relative ${!isLogin ? 'text-white' : 'text-muted-foreground hover:text-white'}`}
            >
              Sign Up
              {!isLogin && <motion.div layoutId="authTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {isLogin ? (
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="name@company.com" required />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium">Password</label>
                    <a href="#" className="text-xs text-accent hover:underline">Forgot password?</a>
                  </div>
                  <Input type="password" placeholder="••••••••" required />
                </div>
                <Button type="submit" variant="primary" className="w-full mt-2 h-11 text-base">
                  Log In
                </Button>
              </form>
            ) : (
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input type="text" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="name@company.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <Input type="password" placeholder="Create a strong password" required />
                </div>
                <Button type="submit" variant="accent" className="w-full mt-2 h-11 text-base">
                  Sign Up
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By signing up, you agree to our <a href="#" className="underline">Terms of Service</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
