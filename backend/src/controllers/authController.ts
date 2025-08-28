import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { generateOTP } from '../utils/otp';

export async function signupEmail(req: Request, res: Response) {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email required' });
  let user = await User.findOne({ email });
  if (!user) user = await User.create({ email });
  const otp = generateOTP();
  user.otp = otp;
  await user.save();
  // TODO: Send OTP via email (integration needed)
  res.json({ message: 'OTP sent to email' });
}

export async function verifyOTP(req: Request, res: Response) {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });
  if (!user || user.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });
  user.otp = undefined;
  await user.save();
  const secret = process.env.JWT_SECRET || '';
  const token = jwt.sign({ id: user._id, email: user.email }, secret, { expiresIn: '1d' });
  res.json({ token, user });
}
