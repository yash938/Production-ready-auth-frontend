import React from 'react'
import { NavLink } from 'react-router'

const OAuth2Button = () => {
  return (
    <div>
        <NavLink to={`${import.meta.env.VITE_BASE_URL || 'http://localhost:8090/'}oauth2/authorization/google`}>
         <button type='button' className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border/60 bg-background/60 px-5 py-3.5 font-semibold shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-accent active:scale-[0.98]">

              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                className="h-5 w-5"
              />

              Continue with Google

            </button>
            </NavLink>

            {/* Github */}
            <NavLink to={`${import.meta.env.VITE_BASE_URL || 'http://localhost:8090/'}oauth2/authorization/github`}>
            <button type='button' className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border/60 bg-background/60 px-5 py-3.5 font-semibold shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-accent active:scale-[0.98]">

              <img
                src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
                alt="github"
                className="h-5 w-5 dark:invert"
              />

              Continue with Github

            </button>
            </NavLink>

    </div>
  )
}

export default OAuth2Button