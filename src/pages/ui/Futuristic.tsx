import React from 'react'
import {
  ShieldCheck,
  LockKeyhole,
  UserCheck,
  ArrowRight
} from 'lucide-react'
import { NavLink } from 'react-router'

const Futuristic = () => {
  return (
    <>
      <main className="min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-muted/20 text-foreground transition-colors duration-500">

        {/* HERO SECTION */}
        <section className="relative flex flex-col items-center justify-center px-6 py-32 text-center">

          {/* Background Glow */}
          <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-primary/20 blur-3xl dark:bg-primary/10" />

          <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-500/10" />

          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:45px_45px] opacity-[0.03] dark:opacity-[0.06]" />

          {/* CONTENT */}
          <div className="relative z-10">

            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-5 py-2 shadow-lg backdrop-blur-xl">

              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

              <span className="text-sm font-medium text-muted-foreground">
                Production Ready Authentication System
              </span>

            </div>

            {/* Logo */}
            <div className="mx-auto mb-10 flex h-32 w-32 items-center justify-center rounded-[2.5rem] border border-border/50 bg-gradient-to-br from-primary to-violet-500 shadow-[0_20px_80px_rgba(0,0,0,0.35)] transition-all duration-500 hover:scale-105">

              <span className="text-6xl font-black text-white">
                A
              </span>

            </div>

            {/* Heading */}
            <h1 className="mx-auto max-w-6xl text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl">

              Next Generation
              <br />

              <span className="bg-gradient-to-r from-primary via-violet-500 to-pink-500 bg-clip-text text-transparent">
                Authentication
              </span>

            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-10 max-w-3xl text-lg leading-9 text-muted-foreground md:text-2xl">

              Secure your applications with blazing-fast authentication,
              JWT authorization, protected routes, encrypted credentials,
              and enterprise-grade backend architecture.

            </p>

            {/* Buttons */}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-5">

              <NavLink to="/login">

                <button className="group flex items-center gap-2 rounded-2xl bg-primary px-10 py-5 text-lg font-bold text-primary-foreground shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-primary/40">

                  Login

                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

                </button>

              </NavLink>

              <NavLink to="/signup">

                <button className="rounded-2xl border border-border/70 bg-background/70 px-10 py-5 text-lg font-bold shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-accent">

                  Signup

                </button>

              </NavLink>

            </div>

            {/* Mini Stats */}
            <div className="mx-auto mt-24 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">

              <div className="rounded-[2rem] border border-border/60 bg-background/60 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <h2 className="mb-3 text-4xl font-black">
                  JWT
                </h2>

                <p className="leading-7 text-muted-foreground">
                  Advanced token-based authentication with secure access control.
                </p>

              </div>

              <div className="rounded-[2rem] border border-border/60 bg-background/60 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <h2 className="mb-3 text-4xl font-black">
                  React
                </h2>

                <p className="leading-7 text-muted-foreground">
                  Built using React, TypeScript, Tailwind, and shadcn/ui.
                </p>

              </div>

              <div className="rounded-[2rem] border border-border/60 bg-background/60 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <h2 className="mb-3 text-4xl font-black">
                  Secure
                </h2>

                <p className="leading-7 text-muted-foreground">
                  Encrypted credentials and scalable backend protection.
                </p>

              </div>

            </div>

          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="mx-auto max-w-7xl px-6 py-28">

          {/* Heading */}
          <div className="mb-20 text-center">

            <h2 className="mb-5 text-5xl font-black tracking-tight">
              Everything You Need
            </h2>

            <p className="mx-auto max-w-3xl text-xl leading-8 text-muted-foreground">

              Powerful authentication tools crafted for modern secure applications.

            </p>

          </div>

          {/* Cards */}
          <div className="grid gap-10 lg:grid-cols-3">

            {/* CARD 1 */}
            <div className="group rounded-[2rem] border border-border/60 bg-background/70 p-10 shadow-lg backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10">

                <ShieldCheck className="h-10 w-10 text-primary" />

              </div>

              <h3 className="mb-5 text-3xl font-bold">
                Secure Authentication
              </h3>

              <p className="text-lg leading-8 text-muted-foreground">

                JWT login system with advanced security and protected access flow.

              </p>

            </div>

            {/* CARD 2 */}
            <div className="group rounded-[2rem] border border-border/60 bg-background/70 p-10 shadow-lg backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10">

                <LockKeyhole className="h-10 w-10 text-primary" />

              </div>

              <h3 className="mb-5 text-3xl font-bold">
                Data Protection
              </h3>

              <p className="text-lg leading-8 text-muted-foreground">

                Password encryption, token validation, and safe backend architecture.

              </p>

            </div>

            {/* CARD 3 */}
            <div className="group rounded-[2rem] border border-border/60 bg-background/70 p-10 shadow-lg backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10">

                <UserCheck className="h-10 w-10 text-primary" />

              </div>

              <h3 className="mb-5 text-3xl font-bold">
                User Management
              </h3>

              <p className="text-lg leading-8 text-muted-foreground">

                Manage sessions, authorization, and scalable authentication systems.

              </p>

            </div>

          </div>
        </section>

        {/* CTA SECTION */}
        <section className="px-6 pb-28">

          <div className="mx-auto max-w-6xl rounded-[3rem] border border-border/60 bg-background/70 p-16 text-center shadow-2xl backdrop-blur-xl">

            <h2 className="mb-8 text-5xl font-black leading-tight">

              Build Secure
              <br />

              Modern Applications

            </h2>

            <p className="mx-auto mb-12 max-w-3xl text-xl leading-9 text-muted-foreground">

              Start building scalable authentication systems with React,
              TypeScript, JWT security, and modern backend architecture.

            </p>

            <button className="rounded-2xl bg-primary px-12 py-5 text-xl font-bold text-primary-foreground shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-primary/40">

              Start Now

            </button>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="border-t border-border/60 py-8 text-center text-muted-foreground">

          <p className="text-sm">
            © 2026 Auth App • Secure • Fast • Modern
          </p>

        </footer>

      </main>
    </>
  )
}

export default Futuristic