import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import Navbar from '../components/Navbar';

const Profile = () => {
    const { user, updateUserData } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [apiError, setApiError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name || formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please provide a valid email';
        }

        // Password validation (only if changing password)
        if (formData.newPassword) {
            if (!formData.currentPassword) {
                newErrors.currentPassword = 'Current password is required';
            }

            if (formData.newPassword.length < 6) {
                newErrors.newPassword = 'Password must be at least 6 characters';
            } else if (!/\d/.test(formData.newPassword)) {
                newErrors.newPassword = 'Password must contain at least one number';
            }

            if (formData.newPassword !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match';
            }
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        setSuccess('');

        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);

        try {
            const updateData = {
                name: formData.name,
                email: formData.email,
            };

            // Only include password fields if changing password
            if (formData.newPassword) {
                updateData.currentPassword = formData.currentPassword;
                updateData.newPassword = formData.newPassword;
            }

            const response = await userAPI.updateProfile(updateData);
            updateUserData(response.data.data.user);
            setSuccess('Profile updated successfully!');

            // Clear password fields
            setFormData((prev) => ({
                ...prev,
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            }));
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to update profile';
            setApiError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8 animate-fade-in">
                    <h1 className="text-4xl font-bold text-gradient mb-2">Profile Settings</h1>
                    <p className="text-dark-400">Manage your account information and security</p>
                </div>

                {/* Profile Form */}
                <div className="card animate-slide-up">
                    {/* Success Message */}
                    {success && (
                        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
                            {success}
                        </div>
                    )}

                    {/* Error Message */}
                    {apiError && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* User Info Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
                            <div className="space-y-4">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="label">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`input ${errors.name ? 'input-error' : ''}`}
                                        disabled={loading}
                                    />
                                    {errors.name && <p className="error-message">{errors.name}</p>}
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="label">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`input ${errors.email ? 'input-error' : ''}`}
                                        disabled={loading}
                                    />
                                    {errors.email && <p className="error-message">{errors.email}</p>}
                                </div>

                                {/* Role (Read-only) */}
                                <div>
                                    <label className="label">Role</label>
                                    <div className="flex items-center space-x-2">
                                        <span className={`badge ${user?.role === 'admin' ? 'badge-primary' : 'badge-secondary'}`}>
                                            {user?.role}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-dark-700"></div>

                        {/* Password Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Change Password</h3>
                            <p className="text-sm text-dark-400 mb-4">
                                Leave blank if you don't want to change your password
                            </p>
                            <div className="space-y-4">
                                {/* Current Password */}
                                <div>
                                    <label htmlFor="currentPassword" className="label">
                                        Current Password
                                    </label>
                                    <input
                                        type="password"
                                        id="currentPassword"
                                        name="currentPassword"
                                        value={formData.currentPassword}
                                        onChange={handleChange}
                                        className={`input ${errors.currentPassword ? 'input-error' : ''}`}
                                        placeholder="••••••••"
                                        disabled={loading}
                                    />
                                    {errors.currentPassword && <p className="error-message">{errors.currentPassword}</p>}
                                </div>

                                {/* New Password */}
                                <div>
                                    <label htmlFor="newPassword" className="label">
                                        New Password
                                    </label>
                                    <input
                                        type="password"
                                        id="newPassword"
                                        name="newPassword"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                        className={`input ${errors.newPassword ? 'input-error' : ''}`}
                                        placeholder="••••••••"
                                        disabled={loading}
                                    />
                                    {errors.newPassword && <p className="error-message">{errors.newPassword}</p>}
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label htmlFor="confirmPassword" className="label">
                                        Confirm New Password
                                    </label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
                                        placeholder="••••••••"
                                        disabled={loading}
                                    />
                                    {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex items-center justify-end pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary flex items-center"
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner mr-2"></span>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
