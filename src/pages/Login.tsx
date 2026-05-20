import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  Mail,
  LockKeyhole,
  ArrowRight,
  CheckCircle2Icon,
} from "lucide-react";
import type LoginData from "@/models/LoginData";
import toast from "react-hot-toast";
import { loginUser } from "@/services/AuhService";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import useAuth from "@/zustand/Store";
import OAuth2Button from "@/components/OAuth2Button";

const Login = () => {

  

  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState<boolean>(false);

  // handling for error
  const [error, setError] = useState<any>(false);

 const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setLoginData({
    ...loginData,
    [e.target.name]: e.target.value
  });
};
    const navigate = useNavigate();
    const login = useAuth(state=>state.login);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setLoading(true);
  setError(false);

  if (loginData.email.trim() === "") {
    toast.error("Email is required");
    setLoading(false);
    return;
  }

  if (loginData.password.trim() === "") {
    toast.error("Password is required");
    setLoading(false);
    return;
  }

  try {
    setLoading(true);

    // const result = await loginUser(loginData);

    // console.log(result);

    const userInfo = await login(loginData);
    console.log(userInfo);


    toast.success("Login successful");

    setLoginData({
      email: "",
      password: ""
    });

    navigate("/dashboard");

  } catch (error:any) {

    console.log(error);

    if(error?.status){
      setError(error?.response.data.message)
    }

  } finally {
      setLoading(false);

  }
};

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 text-foreground">

      {/* Background Effects */}
      <div className="absolute left-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-primary/20 blur-3xl dark:bg-primary/10" />

      <div className="absolute bottom-[-120px] right-[-120px] h-[320px] w-[320px] rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-500/10" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:42px_42px] opacity-[0.03] dark:opacity-[0.05]" />

      {/* Card */}
      <section className="relative z-10 w-full max-w-md">

        <div className="rounded-[2rem] border border-border/60 bg-background/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.15)] backdrop-blur-2xl dark:shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

          {/* Logo */}
          <div className="mb-6 flex justify-center">

            <div className="flex h-20 w-20 items-center justify-center rounded-[1.8rem] bg-gradient-to-br from-primary to-violet-500 shadow-2xl">

              <span className="text-4xl font-black text-white">
                A
              </span>

            </div>

          </div>

          {/* Heading */}
          <div className="mb-8 text-center">

            <h1 className="text-4xl font-black tracking-tight">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Login to continue your secure experience.
            </p>

          </div>

          {error 
          && 
          <Alert variant="destructive" className="mb-6">
            <AlertTitle>{
              error?.response ? error?.response?.data?.message: error?.message
              }</AlertTitle>
            </Alert>
            }

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* Email */}
            <div>

              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <div className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 px-4 py-3 transition-all duration-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">

                <Mail className="h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  name="email"
                  value={loginData.email}
                  onChange={handleChange}
                />

              </div>

            </div>

            {/* Password */}
            <div>

              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <div className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 px-4 py-3 transition-all duration-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">

                <LockKeyhole className="h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  name="password"
                  value={loginData.password}
                  onChange={handleChange}
                />

              </div>

            </div>

            {/* Forgot */}
            <div className="flex justify-end">

              <button
                type="button"
                className="text-sm font-medium text-primary transition hover:underline"
              >
                Forgot Password?
              </button>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-primary/40 active:scale-[0.98]"
            >

              {loading ?(<> <Spinner className="animate-spin" /> "Logging.."</>): ("Login")}

              {!loading && (
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              )}

            </button>

         

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-border" />

            <span className="text-xs font-medium tracking-wider text-muted-foreground">
              OR CONTINUE WITH
            </span>

            <div className="h-px flex-1 bg-border" />

          </div>

          {/* Social Buttons */}
          <OAuth2Button/>
           </form>

          {/* Bottom */}
          <p className="mt-7 text-center text-sm text-muted-foreground">

            Don&apos;t have an account?{" "}

            <NavLink
              to="/signup"
              className="font-semibold text-primary transition hover:underline"
            >
              Signup
            </NavLink>

          </p>

        </div>

      </section>

    </main>
  );
};

export default Login;