import { promises as fs } from 'node:fs';
import { DATA_DIR } from './config.js';

export async function ensureFile(file, defaultValue) {
     try {
        await fs.access(file);
     }catch { 
         await fs.mkdir(DATA_DIR, { recursive: true });
         await fs.writeFile(file, JSON.stringify(defaultValue, null, 2));
     }
    } 

export async function readJson(file) {
    const raw = await fs.readFile(file, "utf8");
    return raw.trim() ? JSON.parse(raw) : [];
}

export async function writeJson(file, data) {
    await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
}

export function send(res, status, payload) {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(payload));
}

export function parseBody(req) {
    return new Promise((resolve, reject) => {
        let buf = '';
        req.on('data', (chunk) => {
            buf += chunk.toString();
        });
        req.on('end', () => {
            try {
                const parsed = JSON.parse(buf || '{}');
                resolve(parsed);
            } catch (err) {
                reject(new Error('JSON no valido'));
            }
        });
    });
}

export function normalizeSlot(slot) {
    const d = new Date(slot);
    d.setMinutes(0, 0, 0);
    return d.toISOString();
}