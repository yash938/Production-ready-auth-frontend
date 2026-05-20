import type RegisterData from "@/models/RegisterData";
import apiClient from "@/config/ApiClient";
import type LoginData from "@/models/LoginData";
import type LoginResponseData from "@/models/LoginResponse";
import type User from "@/models/User";
export const registerUser = async(registerData : RegisterData)=>{
    //api call to server to save data

   const response  = await apiClient.post(`/auth/register`,registerData)
   return response.data;

}


export const loginUser = async(loginData : LoginData)=>{
    const response = await apiClient.post<LoginResponseData>("/auth/login",loginData);
    return response.data;
}

export const logout = async () => {
  try {
    const response = await apiClient.post("/auth/logout");
    return response.data;
  } catch (error) {
    return Promise.reject(error);
  }
}

export const loadUserDetails=async(emailId:string)=>{
  const response = await apiClient.get<User>(`/users/email/${emailId}`);
  return response.data;
}

export const refreshToken = async()=>{
  const response = await apiClient.post<LoginResponseData>("/auth/refresh");
  return response.data;
}