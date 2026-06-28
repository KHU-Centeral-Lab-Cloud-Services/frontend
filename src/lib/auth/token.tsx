
export const tokenKey = "authToken";

export function getAuthCookieForHeader(token: string) {
    return `${tokenKey}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict`
}

export async function getToken() {
    if (typeof window !== 'undefined') {
        // Client-side
        const { getClientToken } = await import('./client');
        return getClientToken();
    } else {
        // Server-side
        const { getServerToken } = await import('./server');
        return getServerToken();
    }
}