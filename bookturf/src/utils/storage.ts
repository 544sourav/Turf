import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY  = 'auth_token';

export const saveToken = async(token:string) =>{
    await SecureStore.setItemAsync(TOKEN_KEY,token);
}

export const getToken = async() =>{
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    console.log("Token retrieved from storage:", token);
    return token;
}

export const removeToken= async() =>{
    await SecureStore.deleteItemAsync(TOKEN_KEY);
}