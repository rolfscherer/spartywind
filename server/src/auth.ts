import jwt, { SignOptions } from 'jsonwebtoken';
import { User, AccessTokenPayload, RefreshTokenPayload } from './types';

const ACCESS_TOKEN_SECRET = process.env['ACCESS_TOKEN_SECRET'] || 'access_secret';
const REFRESH_TOKEN_SECRET = process.env['REFRESH_TOKEN_SECRET'] || 'refresh_secret';

export const generateAccessToken = (user: User): string => {
  const payload: AccessTokenPayload = { roles: user.roles, sub: user.email };
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: (process.env['ACCESS_TOKEN_EXPIRY'] as SignOptions['expiresIn']) || '15m',
    algorithm: 'HS384',
  });
};

export const generateRefreshToken = (user: User): string => {
  const payload: RefreshTokenPayload = { sub: user.email };
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: (process.env['REFRESH_TOKEN_EXPIRY'] as SignOptions['expiresIn']) || '7d',
    algorithm: 'HS384',
  });
};

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  return jwt.verify(token, ACCESS_TOKEN_SECRET, { algorithms: ['HS384'] }) as AccessTokenPayload;
};

export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  return jwt.verify(token, REFRESH_TOKEN_SECRET, { algorithms: ['HS384'] }) as RefreshTokenPayload;
};
