
import { setUser } from "@/src/slices/profileSlice";
import {setIsSignedIn } from "../../slices/authSlice";
import { saveToken } from "@/src/utils/storage";
export const sendOTP = async(email: string) => {
    try{
        const res = {
            success: true,
            message: "OTP sent successfully",
            data: {
                email: email,
                otp: "123456"
            }
        }
        if(!res.success){
            throw new Error(res.message)
        }
        return res;
    }
    catch(error){
        console.log(error);
        throw error;
    }
}
export const signup = async(email: string, password: string, otp: string ,dispatch:any) => {
    try{
        const res = {
            success: true,
            message: "User created successfully",
            data: {
                email: email,
                password: password,
                otp: otp
            }
        }
        
        saveToken("fake-jwt-token");
        dispatch(setIsSignedIn(true));
        dispatch(setUser(res.data));
        if(!res.success){
            throw new Error(res.message)
        }
        return res;
    }
    catch(error){
        console.log(error);
        throw error;
    }
}

export const login = async(email: string, password: string,dispatch:any) => {
    try{
        const res = {
            success: true,
            message: "User logged in successfully",
            data: {
                email: email,
                password: password
            }
           
        }
        
        if(!res.success){
            throw new Error(res.message)
        }
        saveToken("fake-jwt-token");
        dispatch(setIsSignedIn(true));
        dispatch(setUser(res.data));
        return res;
    }
    catch(error){
        console.log(error);
        throw error;
    }
}