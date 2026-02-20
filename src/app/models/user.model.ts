export interface User {
  email: string;
  roles: ('admin' | 'user')[];
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
}

export interface UserInfo extends User {
  iat: number;
  exp: number;
}
