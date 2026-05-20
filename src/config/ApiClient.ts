import { refreshToken } from '@/services/AuhService';
import useAuth from '@/zustand/Store';
import axios from 'axios';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:8090/api",
    headers:{
        "Content-Type":"application/json"
    },
    withCredentials:true,
    timeout:10000
})

apiClient.interceptors.request.use((config)=>{
    const token=useAuth.getState().accessToken;
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})


let isRefresh = false;
let pending: any[]=[];

function queueRequest(request:any){
    pending.push(request);
    }

function resolveQueue(newToken:string){
    pending.forEach((cb)=>cb(newToken));
    pending=[];
}


apiClient.interceptors.response.use((response)=>{
    return response;
},async (error)=>{
    const original = error.config;
    if(error.response.status===401 || original._retry){
        console.log("original retry",original._retry);
        return Promise.reject(error);
    }
    return Promise.reject(error);

    // we will try to refresh the token
    if(isRefresh){
        return new Promise((resolve,reject)=>
        queueRequest((token)=>{
          if(!token) return reject();
          original.headers.Authorization = `Bearer ${token}`;
          return resolve(apiClient(original));  
        })
        );
    }
    isRefresh = true;

    try {
        const loginResponse = await refreshToken();
        const newToken = loginResponse.accessToken;
        if(!newToken) throw new Error("Token refresh failed");
       useAuth.getState().changeLoginData(loginResponse.accessToken,loginResponse.userDto,true);
       resolveQueue(newToken);
       return apiClient(original);
    } catch (error) {
        resolveQueue(null);
        useAuth.getState().logout(true);
        return Promise.reject(error);
        
    }finally{
        isRefresh = true;
    }
})

export default apiClient;
