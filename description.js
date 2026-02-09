"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const crypto_1 = __importDefault(require("crypto"));
const router = express_1.default.Router();
const descFilePath = path_1.default.join(__dirname, '../../data/description.json');
// Ensure data directory exists
const dataDir = path_1.default.dirname(descFilePath);
if (!fs_1.default.existsSync(dataDir)) {
    fs_1.default.mkdirSync(dataDir, { recursive: true });
}
// Initialize description file if missing
if (!fs_1.default.existsSync(descFilePath)) {
    fs_1.default.writeFileSync(descFilePath, JSON.stringify([], null, 2));
}
function readDescriptions() {
    try {
        const raw = fs_1.default.readFileSync(descFilePath, 'utf-8');
        return JSON.parse(raw);
    }
    catch (err) {
        console.error('Error reading descriptions file:', err);
        return [];
    }
}
function writeDescriptions(items) {
    try {
        fs_1.default.writeFileSync(descFilePath, JSON.stringify(items, null, 2));
    }
    catch (err) {
        console.error('Error writing descriptions file:', err);
        throw new Error('Failed to save description data');
    }
}
router.post('/', (req, res) => {
    try {
        const { email, name, description } = req.body;
        if (!email || !name || !description) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const items = readDescriptions();
        const newItem = {
            id: crypto_1.default.randomUUID(),
            email,
            name,
            description,
            createdAt: new Date().toISOString(),
        };
        items.push(newItem);
        writeDescriptions(items);
        return res.status(201).json({ message: 'Description saved', item: newItem });
    }
    catch (err) {
        console.error('Save description error:', err);
        return res.status(500).json({ message: 'Failed to save description' });
    }
});
exports.default = router;
//# sourceMappingURL=description.js.map