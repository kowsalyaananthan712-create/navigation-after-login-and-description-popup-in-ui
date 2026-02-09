import express, { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { validateSignupForm, validateLoginForm } from '../utils/validation';

const router: Router = express.Router();

// Path to users database file
const usersFilePath = path.join(__dirname, '../../data/users.json');

// Ensure data directory exists
const dataDir = path.dirname(usersFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize users file if it doesn't exist
if (!fs.existsSync(usersFilePath)) {
  const demoUser = {
    id: crypto.randomUUID(),
    name: 'Demo User',
    email: 'demo@example.com',
    mobile: '1234567890',
    passwordHash: hashPassword('Demo@1234'),
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(usersFilePath, JSON.stringify([demoUser], null, 2));
}

// Utility functions
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + process.env.SALT || 'shopping-salt').digest('hex');
}

function readUsers(): any[] {
  try {
    const data = fs.readFileSync(usersFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading users file:', err);
    return [];
  }
}

function writeUsers(users: any[]): void {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
  } catch (err) {
    console.error('Error writing users file:', err);
    throw new Error('Failed to save user data');
  }
}

function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Sign Up Route
router.post('/signup', (req: Request, res: Response) => {
  try {
    const { name, email, mobile, password } = req.body;

    // Validate input
    const validation = validateSignupForm({
      name,
      email,
      mobile,
      password,
      confirmPassword: password,
    });

    if (!validation.isValid) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validation.errors,
      });
    }

    // Read existing users
    const users = readUsers();

    // Check if email already exists
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return res.status(409).json({
        message: 'Email address is already registered',
      });
    }

    // Create new user
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      mobile,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    // Save user
    users.push(newUser);
    writeUsers(users);

    // Return user data (without password)
    const token = generateToken();
    return res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({
      message: 'Sign up failed. Please try again later.',
    });
  }
});

// Login Route
router.post('/login', (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validate input
    const validation = validateLoginForm({
      email,
      password,
    });

    if (!validation.isValid) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validation.errors,
      });
    }

    // Read users
    const users = readUsers();

    // Find user by email
    const user = users.find(
      u =>
        u.email.toLowerCase() === email.toLowerCase()
    );

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    // Verify password
    const passwordHash = hashPassword(password);
    if (passwordHash !== user.passwordHash) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    // Generate token
    const token = generateToken();

    // Return user data (without password)
    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      message: 'Login failed. Please try again later.',
    });
  }
});

// Get user profile route (for testing)
router.get('/profile', (req: Request, res: Response) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        message: 'Unauthorized',
      });
    }

    // In a real app, you'd verify the token here
    return res.status(200).json({
      message: 'Profile retrieved',
    });
  } catch (error) {
    console.error('Profile error:', error);
    return res.status(500).json({
      message: 'Failed to retrieve profile',
    });
  }
});

export default router;
