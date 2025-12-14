import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { getUser, saveAuthData, clearAuthData, isAuthenticated } from '../utils/auth';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getUser());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is authenticated on mount
        const checkAuth = async () => {
            if (isAuthenticated()) {
                try {
                    const response = await authAPI.getMe();
                    setUser(response.data.data.user);
                } catch (error) {
                    console.error('Auth check failed:', error);
                    clearAuthData();
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        const response = await authAPI.login({ email, password });
        const { user, token, refreshToken } = response.data.data;
        saveAuthData(user, token, refreshToken);
        setUser(user);
        return response.data;
    };

    const register = async (name, email, password) => {
        const response = await authAPI.register({ name, email, password });
        const { user, token, refreshToken } = response.data.data;
        saveAuthData(user, token, refreshToken);
        setUser(user);
        return response.data;
    };

    const logout = async () => {
        try {
            await authAPI.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            clearAuthData();
            setUser(null);
        }
    };

    const updateUserData = (userData) => {
        setUser((prev) => ({ ...prev, ...userData }));
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        updateUserData,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
