export interface User {
    id?: string;
    name: string;
    username: string;
    email: string;
    passwordHash?: string;
    bio?: string;
    avatar?: string;
    createdAt?: Date;
}

export interface SafeUser {
    id: string;
    name: string;
    username: string;
    email: string;
    bio: string;
    avatar: string;
    createdAt?: Date;
}