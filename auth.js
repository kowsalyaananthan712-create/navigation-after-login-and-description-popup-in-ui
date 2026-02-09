"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const crypto_1 = __importDefault(require("crypto"));
const validation_1 = require("../utils/validation");
const router = express_1.default.Router();
// Path to users database file
const usersFilePath = path_1.default.join(__dirname, '../../data/users.json');
// Ensure data directory exists
const dataDir = path_1.default.dirname(usersFilePath);
if (!fs_1.default.existsSync(dataDir)) {
    fs_1.default.mkdirSync(dataDir, { recursive: true });
}
// Initialize users file if it doesn't exist
if (!fs_1.default.existsSync(usersFilePath)) {
    const demoUser = {
        id: crypto_1.default.randomUUID(),
        name: 'Demo User',
        email: 'demo@example.com',
        mobile: '1234567890',
        passwordHash: hashPassword('Demo@1234'),
        createdAt: new Date().toISOString(),
    };
    fs_1.default.writeFileSync(usersFilePath, JSON.stringify([demoUser], null, 2));
}
// Utility functions
function hashPassword(password) {
    return crypto_1.default.createHash('sha256').update(password + process.env.SALT || 'shopping-salt').digest('hex');
}
function readUsers() {
    try {
        const data = fs_1.default.readFileSync(usersFilePath, 'utf-8');
        return JSON.parse(data);
    }
    catch (err) {
        console.error('Error reading users file:', err);
        return [];
    }
}
function writeUsers(users) {
    try {
        fs_1.default.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
    }
    catch (err) {
        console.error('Error writing users file:', err);
        throw new Error('Failed to save user data');
    }
}
function generateToken() {
    return crypto_1.default.randomBytes(32).toString('hex');
}
// Sign Up Route
router.post('/signup', (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;
        // Validate input
        const validation = (0, validation_1.validateSignupForm)({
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
            id: crypto_1.default.randomUUID(),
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
    }
    catch (error) {
        console.error('Signup error:', error);
        return res.status(500).json({
            message: 'Sign up failed. Please try again later.',
        });
    }
});
// Login Route
router.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;
        // Validate input
        const validation = (0, validation_1.validateLoginForm)({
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
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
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
    }
    catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({
            message: 'Login failed. Please try again later.',
        });
    }
});
// Get user profile route (for testing)
router.get('/profile', (req, res) => {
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
    }
    catch (error) {
        console.error('Profile error:', error);
        return res.status(500).json({
            message: 'Failed to retrieve profile',
        });
    }
});
exports.default = router;
//# sourceMappingURL=auth.js.map