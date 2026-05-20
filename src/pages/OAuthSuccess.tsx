import { refreshToken } from '@/services/AuhService';
import useAuth from '@/zustand/Store'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

const OAuthSuccess = () => {

    const [isRefreshing,setIsRefreshing] = useState<boolean>(false);

    const navigate = useNavigate();
   const changeLoginData = useAuth((state)=>state.changeLoginData)
    useEffect(() => {
      async function getAccessToken(){
        if(!isRefreshing){
          try {
            setIsRefreshing(true)
            const loginResponse=await refreshToken();
            changeLoginData(loginResponse.accessToken,loginResponse.userDto,true);
            navigate("/");
            toast.success("Login Successful");
          } catch (error) {
            toast.error("Login Failed");
            navigate("/login");
          }finally{
            setIsRefreshing(false);
          }
        }
      }

      getAccessToken();

    }, [])
   
  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-indigo-950">
      <div className="max-w-md w-full px-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center transform transition-all duration-300 hover:scale-105">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Login Successful
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Redirecting to your dashboard...
          </p>

          <div className="animate-bounce text-blue-500">
            <svg
              className="w-8 h-8 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OAuthSuccess