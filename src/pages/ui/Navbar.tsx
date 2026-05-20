import React from 'react'
import { Button } from '../../components/ui/button'
import { NavLink, useNavigate } from 'react-router'
import useAuth from '@/zustand/Store'

function Navbar() {
  const checkLogin = useAuth((state)=>state.checkLogin)
  const user = useAuth((state)=>state.user)
  const logout = useAuth((state)=>state.logout)

  const navigate  = useNavigate();

  return (
    <nav className='py-5 md:py-0 border-b border-gray-400 flex md:flex-row gap-4 md:gap-0 flex-col md:h-14 justify-around items-center'>
        <div className='font-semibold flex items-center gap-2 '>
            <span className='inline-block text-center h-6 w-6 rounded-md bg-gradient-to-r from-primary to-primary/40'></span>
            <span className='text-base tracking-tight'>Auth-App</span>
        </div>
        <div className='flex gap-4 items-center'>
            
          {
            checkLogin() ? (
              <>
                <NavLink to="/dashboard/profile">{user?.name}</NavLink>
            <Button onClick={()=>{
              logout();
              navigate("/");
            }} className='cursor-pointer' variant={'outline'}>Logout</Button>
            
              </>
            ):(<>
              <NavLink to="/">Home</NavLink>
            <NavLink to="/login"><Button className='cursor-pointer' variant={'outline'}>Login</Button></NavLink>
            <NavLink to="/signup"><Button className='cursor-pointer' variant={'outline'}>Sign Up</Button></NavLink>
            </>)
          }
        </div>
    </nav>
  )
}

export default Navbar