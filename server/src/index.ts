import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { User, AuthResponse } from './types';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} from './auth';

dotenv.config();

const app = express();
const port = process.env['PORT'] || 3000;

app.use(cors());
app.use(express.json());

// In-Memory User Store (for demonstration)
const users: User[] = [
  {
    email: 'admin@mail.com',
    password: 'password123',
    firstName: 'Admin',
    lastName: 'User',
    roles: ['admin', 'user'],
  },
  {
    email: 'user@mail.com',
    password: 'password123',
    firstName: 'Regular',
    lastName: 'User',
    roles: ['user'],
  },
];

// Login Route
app.post('/login', (req: Request, res: Response): void => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const response: AuthResponse = {
    access_token: generateAccessToken(user),
    refresh_token: generateRefreshToken(user),
  };

  res.json(response);
});

// Refresh Token Route
app.post('/refresh', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Refresh token required' });
    return;
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ message: 'Refresh token required' });
    return;
  }

  try {
    const payload = verifyRefreshToken(token);
    const user = users.find((u) => u.email === payload.sub);

    if (!user) {
      res.status(401).json({ message: 'User not found' });
      return;
    }

    const response: AuthResponse = {
      access_token: generateAccessToken(user),
      refresh_token: generateRefreshToken(user), // Optional: Rotate refresh token
    };

    res.json(response);
  } catch (err) {
    console.error('Refresh token error:', err);
    res.status(403).json({ message: 'Invalid or expired refresh token' });
  }
});

// Protected Route Example
app.get('/me', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  try {
    const payload = verifyAccessToken(token);
    const user = users.find((u) => u.email === payload.sub);

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    res.json({ ...userWithoutPassword, ...payload });
  } catch (err) {
    console.error('Token verification error:', err);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Update Profile Route
app.put('/me', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  try {
    const payload = verifyAccessToken(token);
    const userIndex = users.findIndex((u) => u.email === payload.sub);

    if (userIndex === -1) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const { firstName, lastName, email } = req.body;

    // Update fields
    if (firstName) users[userIndex].firstName = firstName;
    if (lastName) users[userIndex].lastName = lastName;
    if (email) users[userIndex].email = email;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = users[userIndex];
    res.json(userWithoutPassword);
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Change Password Route
app.put('/me/password', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  try {
    const payload = verifyAccessToken(token);
    const userIndex = users.findIndex((u) => u.email === payload.sub);

    if (userIndex === -1) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const { currentPassword, newPassword } = req.body;

    if (users[userIndex].password !== currentPassword) {
      res.status(400).json({ message: 'Invalid current password' });
      return;
    }

    users[userIndex].password = newPassword;
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error('Change password error:', err);
    res.status(401).json({ message: 'Invalid token' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
