import axios from "axios";
import { useAuthStore } from "../stores/auth.store";

export const api= axios.create({
    baseURL: "http://localhost:5173",
    headers: {
        "Content-Type": "application/json"
    },
});

api.interceptors.request.use((config)=> {
    const token =useAuthStore.getState().accessToken;

    if(token)
 {
    config.headers.Authorization= `Bearer ${token}`
 }

 return config;
})

api.interceptors.response.use(
    (Response) => Response,

    (error) => {
        if (error.response?.status === 401) {
            useAuthStore.getState().logout() ;
        }
        return Promise.reject(error)
    }
)