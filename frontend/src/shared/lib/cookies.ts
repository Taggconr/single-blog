import {cookies} from "next/headers";
import {parseJwt} from "@/shared/lib/utils";

export async function getAccessToken() {
    const store = await cookies();
    return store.get("access_token")?.value;
}

export async function getRefreshToken() {
    const store = await cookies();
    return store.get("refresh_token")?.value;
}

export async function hasAuthCookies() {
    const refresh = await getRefreshToken();
    return !!refresh;
}

export async function getAllAuthCookies() {
    const store= await cookies();
    return {
        access_token: store?.get("access_token")?.value,
        refresh_token: store?.get("refresh_token")?.value,
    };
}

export async function getUserDataFromCookies() {
    const token= await getAccessToken();
    if(!token){
        return null;
    }

    const payLoad = parseJwt(token);
    if(!payLoad){
        return null;
    }

    return {
        role: payLoad.role as string,
        userId: payLoad.sub as string,
        email: payLoad.email as string,
    };
}