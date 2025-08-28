import { Router } from 'express';
import passport from 'passport';
import { signupEmail, verifyOTP } from '../controllers/authController';
import { authenticateJWT } from '../middleware/auth';
import User from '../models/User';

const router = Router();

router.get('/me', authenticateJWT, async (req, res) => {
	let userId;
	if (typeof req.user === 'string') {
		userId = req.user;
	} else if (req.user && typeof req.user === 'object' && 'id' in req.user) {
		userId = (req.user as any).id;
	}
	if (!userId) return res.status(401).json({ message: 'Unauthorized' });
	const user = await User.findById(userId);
	if (!user) return res.status(404).json({ message: 'User not found' });
	res.json(user);
});

router.post('/signup', signupEmail);
router.post('/verify-otp', verifyOTP);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/login' }), (req, res) => {
	// On success, send JWT and user info
	res.redirect('/'); // Frontend should handle token
});
export default router;
