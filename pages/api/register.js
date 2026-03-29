import bcrypt from 'bcryptjs';
import { validInvites } from '../../lib/invites';

const users = [];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, password, inviteCode } = req.body || {};

  if (!username || !password || !inviteCode) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const normalized = String(inviteCode).trim().toUpperCase();

  if (!validInvites.includes(normalized)) {
    return res.status(403).json({ error: 'Invalid invite' });
  }

  const alreadyExists = users.some((u) => u.username === username);
  if (alreadyExists) {
    return res.status(409).json({ error: 'User already exists' });
  }

  const hashed = await bcrypt.hash(password, 10);
  users.push({
    username,
    password: hashed,
    inviteCode: normalized,
    createdAt: Date.now()
  });

  return res.status(200).json({ success: true, message: 'Registration complete' });
}
