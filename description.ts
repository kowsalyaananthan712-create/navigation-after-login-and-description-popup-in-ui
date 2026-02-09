import express, { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

const router: Router = express.Router();

const descFilePath = path.join(__dirname, '../../data/description.json');

// Ensure data directory exists
const dataDir = path.dirname(descFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize description file if missing
if (!fs.existsSync(descFilePath)) {
  fs.writeFileSync(descFilePath, JSON.stringify([], null, 2));
}

function readDescriptions(): any[] {
  try {
    const raw = fs.readFileSync(descFilePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading descriptions file:', err);
    return [];
  }
}

function writeDescriptions(items: any[]): void {
  try {
    fs.writeFileSync(descFilePath, JSON.stringify(items, null, 2));
  } catch (err) {
    console.error('Error writing descriptions file:', err);
    throw new Error('Failed to save description data');
  }
}

router.post('/', (req: Request, res: Response) => {
  try {
    const { email, name, description } = req.body;

    if (!email || !name || !description) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const items = readDescriptions();
    const newItem = {
      id: crypto.randomUUID(),
      email,
      name,
      description,
      createdAt: new Date().toISOString(),
    };
    items.push(newItem);
    writeDescriptions(items);

    return res.status(201).json({ message: 'Description saved', item: newItem });
  } catch (err) {
    console.error('Save description error:', err);
    return res.status(500).json({ message: 'Failed to save description' });
  }
});

export default router;
