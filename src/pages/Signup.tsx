import React, { useState, type FormEvent } from "react";
import { NavLink, useNavigate } from "react-router";
import type RegisterData from "@/models/RegisterData";



import {
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";
import { registerUser } from "@/services/AuhService";
import OAuth2Button from "@/components/OAuth2Button";

const Signup = () => {


  const [data,setData] = useState<RegisterData>({
    name:"",
    email:"",
    password:"",
  })

  const [loading,setLoading] = useState<boolean>(false);
  const [error,setError] = useState(null);

  //handling form change
  const handleFormChange = (event:React.ChangeEvent<HTMLInputElement>)=>{
    // console.log(event.target.name)
    // console.log(event.target.value)
  
    setData((value)=>({
      ...value,
      [event.target.name]:event.target.value
    }))
  }


  //handliong form submit
  const handleSubmitForm= async(event:React.FormEvent)=>{
    event.preventDefault();
    console.log(data);

    if(data.name.trim() === ''){
      toast.error("name is required");
      return;
    }
    if(data.email.trim() === ''){
      toast.error("email is required");
      return;
    }
    if(data.password.trim() === ''){
      toast.error("password is required");
      return;
    }

    try {
      const result = await registerUser(data);
      console.log(result);
      toast.success("Registration successful");
      setData({
         name:"",
    email:"",
    password:""
      })
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error("Registration failed");
    }finally{
      setLoading(false);
    }
  }

  const navigate = useNavigate();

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
              Create Account
            </h1>

            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Join Auth App and start your secure journey.
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmitForm} className="space-y-5">

            {/* Name */}
            <div>

              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <div className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 px-4 py-3 transition-all duration-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">

                <User className="h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  name="name"
                  value={data.name}
                  onChange={handleFormChange}
                />

              </div>

            </div>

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
                  value={data.email}
                  onChange={handleFormChange}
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
                  placeholder="Create a password"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  name="password"
                  value={data.password}
                  onChange={handleFormChange}
                />

              </div>

            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-primary/40 active:scale-[0.98]"
            >

              Create Account

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

            </button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-border" />

            <span className="text-xs font-medium tracking-wider text-muted-foreground">
              OR CONTINUE WITH
            </span>

            <div className="h-px flex-1 bg-border" />

          </div>

          {/* Social Buttons */}
          <div className="space-y-3">

            {/* Google */}
           <OAuth2Button/>

          </div>

          {/* Bottom */}
          <p className="mt-7 text-center text-sm text-muted-foreground">

            Already have an account?{" "}

            <NavLink
              to="/login"
              className="font-semibold text-primary transition hover:underline"
            >
              Login
            </NavLink>

          </p>

        </div>

      </section>
    </main>
  );
};

export default Signup;