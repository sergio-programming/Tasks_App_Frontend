import { SessionUser, User } from "../users/user.model";

export interface LoginPaylaod {
    email: string;
    password: string;
}

export interface RegisterData {
    fullName: string;
    email: string;
    password: string;
}

export interface LoginResponse {
    message: string;
    accessToken: string;
    user: SessionUser;
}

export interface SignupResponse {
    message: string;
    user: User
}

export interface AuthSession {
    accessToken: string;
    user: SessionUser;
}