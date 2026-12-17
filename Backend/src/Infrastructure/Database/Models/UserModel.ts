import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDocument extends Document {
    name: string;
    username: string;
    email: string;
    passwordHash: string;
    bio: string;
    avatar: string;
    createdAt: Date;
}

const UserSchema = new Schema<IUserDocument>({
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    bio: { type: String, default: 'Escritor y lector en Librox' },
    avatar: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now }
});

export const UserModel = mongoose.model<IUserDocument>('User', UserSchema);