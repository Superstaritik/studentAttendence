import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

export const signToken = (payload, options = {}) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d', ...options });
};

export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};
