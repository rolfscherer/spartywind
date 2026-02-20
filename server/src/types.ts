export interface User {
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  roles: string[];
}

export interface AccessTokenPayload {
  roles: string[];
  sub: string;
  iat?: number;
  exp?: number;
}

export interface RefreshTokenPayload {
  sub: string;
  iat?: number;
  exp?: number;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
}
