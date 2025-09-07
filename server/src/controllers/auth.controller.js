import Teacher from '../models/Teacher.js';
import { OAuth2Client } from 'google-auth-library';
import { signToken } from '../utils/jwt.js';

const googleClient = new OAuth2Client();

export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    const exists = await Teacher.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email already registered' });
    const t = new Teacher({ name, email });
    await t.setPassword(password);
    await t.save();
    const token = signToken({ id: t._id });
    res.json({ token, user: { id: t._id, name: t.name, email: t.email } });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const t = await Teacher.findOne({ email });
    if (!t || !(await t.validatePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = signToken({ id: t._id });
    res.json({ token, user: { id: t._id, name: t.name, email: t.email } });
  } catch (err) {
    next(err);
  }
};

export const googleAuth = async (req, res, next) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ error: 'Missing idToken' });
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();
    const email = payload.email;
    const name = payload.name || email.split('@')[0];
    const googleId = payload.sub;

    let t = await Teacher.findOne({ email });
    if (!t) {
      t = new Teacher({ name, email, googleId });
      await t.save();
    }
    const token = signToken({ id: t._id });
    res.json({ token, user: { id: t._id, name: t.name, email: t.email } });
  } catch (err) {
    next(err);
  }
};

export const me = async (req, res, next) => {
  try {
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
};
