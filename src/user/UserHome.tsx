import React, { useState } from 'react'
import UserLayout from './UserLayout'
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
  ShieldCheck,
  Users,
  Database,
  Activity,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react";
import useAuth from '@/zustand/Store';
import { loadUserDetails } from '@/services/AuhService';
import type UserT from '@/models/User';

const UserHome = () => {

  const user = useAuth(state=>state.user);
  const [user1,setUser1] =useState<UserT | null>(null);

  const getUserData=async()=>{
    try{
    const user1 =   await loadUserDetails(user?.email);
    setUser1(user1);
    console.log(user1);
    }catch(error){
      console.log(error);
    }
  }
  const features = [
    {
      title: "Secure Authentication",
      description:
        "JWT based authentication with protected routes and role management.",
      icon: <ShieldCheck className="h-8 w-8" />,
    },
    {
      title: "User Management",
      description:
        "Manage users, profiles, permissions and account settings easily.",
      icon: <Users className="h-8 w-8" />,
    },
    {
      title: "Database Integration",
      description:
        "Seamless backend integration using Spring Boot and MongoDB/MySQL.",
      icon: <Database className="h-8 w-8" />,
    },
    {
      title: "Real Time Activity",
      description:
        "Track user activity, analytics and recent system updates.",
      icon: <Activity className="h-8 w-8" />,
    },
  ];

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-slate-100
        via-white
        to-slate-200
        dark:from-[#09090B]
        dark:via-[#111113]
        dark:to-[#18181B]
        text-black
        dark:text-white
        transition-colors
        duration-300
      "
    >
      {/* HERO SECTION */}

      <section className="max-w-7xl mx-auto px-4 pt-12 pb-10">

        <div
          className="
            rounded-[32px]
            overflow-hidden
            border
            border-slate-200
            dark:border-white/10
            bg-white/70
            dark:bg-white/5
            backdrop-blur-xl
            shadow-2xl
          "
        >
          <div className="grid lg:grid-cols-2 gap-10 p-10 lg:p-16">

            {/* LEFT */}

            <div className="flex flex-col justify-center">

              <div
                className="
                  w-fit
                  px-4
                  py-2
                  rounded-full
                  text-sm
                  font-medium
                  bg-black
                  text-white
                  dark:bg-white
                  dark:text-black
                  mb-6
                "
              >
                Welcome Back 👋
              </div>

              <h1
                className="
                  text-4xl
                  md:text-6xl
                  font-extrabold
                  leading-tight
                "
              >
                Build Secure &
                Modern Applications
              </h1>

              <p
                className="
                  mt-6
                  text-lg
                  leading-8
                  text-slate-600
                  dark:text-slate-400
                "
              >
                Professional authentication system built using
                React, TypeScript, Tailwind CSS, Shadcn UI and
                Spring Boot backend services.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <Button
                  size="lg"
                  className="rounded-2xl text-base"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
 
                <Button onClick={getUserData}
                  size="lg"
                  variant="outline"
                  className="
                    rounded-2xl
                    border-slate-300
                    dark:border-white/10
                  "
                >
                 Get Current User
                </Button>
                <p> {user1?.name}</p>
              </div>
            </div>

            {/* RIGHT */}

            <div className="flex items-center justify-center">

              <div
                className="
                  relative
                  w-full
                  max-w-md
                  h-[400px]
                  rounded-[32px]
                  overflow-hidden
                  border
                  border-slate-200
                  dark:border-white/10
                  bg-gradient-to-br
                  from-black
                  to-zinc-800
                  dark:from-white
                  dark:to-zinc-300
                "
              >
                {/* Floating Cards */}

                <div
                  className="
                    absolute
                    top-6
                    left-6
                    p-5
                    rounded-3xl
                    bg-white/10
                    backdrop-blur-lg
                    border
                    border-white/10
                  "
                >
                  <p className="text-white dark:text-black text-sm">
                    Active Users
                  </p>

                  <h2 className="text-3xl font-bold text-white dark:text-black mt-2">
                    12K+
                  </h2>
                </div>

                <div
                  className="
                    absolute
                    bottom-6
                    right-6
                    p-5
                    rounded-3xl
                    bg-white/10
                    backdrop-blur-lg
                    border
                    border-white/10
                  "
                >
                  <p className="text-white dark:text-black text-sm">
                    Secure APIs
                  </p>

                  <h2 className="text-3xl font-bold text-white dark:text-black mt-2">
                    250+
                  </h2>
                </div>

                <div
                  className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                  "
                >
                  <div
                    className="
                      h-40
                      w-40
                      rounded-full
                      bg-white/10
                      backdrop-blur-xl
                      border
                      border-white/20
                    "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="max-w-7xl mx-auto px-4 pb-16">

        <div className="mb-10">

          <h2 className="text-4xl font-bold">
            Features
          </h2>

          <p className="text-muted-foreground mt-3">
            Everything you need to build scalable secure apps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          {features.map((feature, index) => (
            <Card
              key={index}
              className="
                rounded-3xl
                border
                border-slate-200
                dark:border-white/10
                bg-white/70
                dark:bg-white/5
                backdrop-blur-xl
                shadow-xl
                hover:scale-[1.02]
                transition-all
                duration-300
              "
            >
              <CardContent className="p-8">

                <div
                  className="
                    w-fit
                    p-4
                    rounded-2xl
                    bg-slate-100
                    dark:bg-zinc-900
                    mb-6
                  "
                >
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p
                  className="
                    mt-4
                    text-sm
                    leading-7
                    text-slate-600
                    dark:text-slate-400
                  "
                >
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

export default UserHome