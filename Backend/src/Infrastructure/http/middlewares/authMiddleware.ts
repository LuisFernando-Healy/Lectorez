import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthPayload {
    userId: string;
    username: string;
    email: string;
}

export interface AuthRequest extends Request {
    user?: AuthPayload;
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ success: false, message: 'No autorizado. Token no proporcionado.' });
            return;
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET || 'librox_dev_secret';
        const decoded = jwt.verify(token, secret) as AuthPayload;

        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ success: false, message: 'Sesión expirada o token inválido.' });
    }
};

