import * as jose from "jose";

export const COOKIE_NAME = "auth-token"

const secret = new TextEncoder().encode(process.env.JWT_SECRET)

export type TokenPayload = {
    userId: string;
    email: string;
    role: 'user' | 'admin';
};

export async function signToken(payload: TokenPayload): Promise<string> {
    return new jose.SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(secret);
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
    try {
        const { payload } = await jose.jwtVerify(token, secret, {
            algorithms: ['HS256']
        })
        return payload as TokenPayload;
    } catch (error) {
        return null;   
    }
}


