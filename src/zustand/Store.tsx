import type LoginData from "@/models/LoginData";
import type LoginResponseData from "@/models/LoginResponse";
import type User from "@/models/User";
import { loginUser, logout } from "@/services/AuhService";
import { create } from "zustand";
import {persist} from 'zustand/middleware'

const TOKEN_KEY = "auth_app";

type AuthState = {
  accessToken: string | null;
  user: User | null;
  authStatus: boolean;

  login: (loginData: LoginData) => Promise<LoginResponseData>;
  logout: (silent?: boolean) => void;
  checkLogin : ()=>boolean;

  changeLoginData: (access:string,user:User,authStatus:boolean) => void;
};

const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      user: null,
      authStatus: false,

      login: async (loginData) => {
        try {
          const loginResponse = await loginUser(loginData);
          console.log("in store before set");
          console.log(loginResponse);
          set({
            accessToken: loginResponse.accessToken,
            user: loginResponse.userDto,
            authStatus: true,
          });
          return loginResponse;
        } catch (error) {
          return Promise.reject(error);
        }
      },

      logout: async (silent?: boolean) => {
        try {
          await logout();
        } catch (error) {
          // silently ignore logout API errors
        }
        set({
          accessToken: null,
          user: null,
          authStatus: false,
        });
      },

      checkLogin: () => {
        if (get().accessToken && get().authStatus) {
          return true;
        } else {
          return false;
        }
      },
      changeLoginData: (access:string,user:User,authStatus:boolean)=>{
        set({
          accessToken: access,
          user: user,
          authStatus: authStatus,
        });
      },
    }),
    {
      name: TOKEN_KEY, // key used in localStorage
      partialize: (state) => ({
        accessToken: state.accessToken,
        user: state.user,
        authStatus: state.authStatus,
      }),
    }
  )
);



export default useAuth;