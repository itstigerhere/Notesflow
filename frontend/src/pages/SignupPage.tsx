import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignupPage: React.FC = () => {
	const [email, setEmail] = useState('');
	const [otp, setOtp] = useState('');
	const [step, setStep] = useState<'email' | 'otp'>('email');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleEmailSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		try {
			await axios.post('/api/auth/signup', { email });
			setStep('otp');
		} catch (err: any) {
			setError(err.response?.data?.message || 'Failed to send OTP');
		}
	};

	const handleOtpSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		try {
			const res = await axios.post('/api/auth/verify-otp', { email, otp });
			localStorage.setItem('token', res.data.token);
			navigate('/welcome');
		} catch (err: any) {
			setError(err.response?.data?.message || 'Invalid OTP');
		}
	};

	return (
		<Box sx={{ maxWidth: 400, mx: 'auto', mt: 8, p: 3, boxShadow: 3, borderRadius: 2 }}>
			<Typography variant="h5" mb={2}>Sign Up</Typography>
			{error && <Typography color="error" mb={2}>{error}</Typography>}
			{step === 'email' ? (
				<form onSubmit={handleEmailSubmit}>
					<TextField label="Email" type="email" fullWidth required value={email} onChange={e => setEmail(e.target.value)} margin="normal" />
					<Button type="submit" variant="contained" fullWidth>Send OTP</Button>
				</form>
			) : (
				<form onSubmit={handleOtpSubmit}>
					<TextField label="OTP" fullWidth required value={otp} onChange={e => setOtp(e.target.value)} margin="normal" />
					<Button type="submit" variant="contained" fullWidth>Verify OTP</Button>
				</form>
			)}
			<Box mt={2}>
				<Button variant="outlined" fullWidth href="/api/auth/google">Sign up with Google</Button>
			</Box>
		</Box>
	);
};

export default SignupPage;
