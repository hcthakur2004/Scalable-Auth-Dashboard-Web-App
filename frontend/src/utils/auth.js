/**
 * Get user from localStorage
 */
export const getUser = () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

/**
 * Get token from localStorage
 */
export const getToken = () => {
    return localStorage.getItem('token');
};

/**
 * Get refresh token from localStorage
 */
export const getRefreshToken = () => {
    return localStorage.getItem('refreshToken');
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
    return !!getToken();
};

/**
 * Check if user is admin
 */
export const isAdmin = () => {
    const user = getUser();
    return user?.role === 'admin';
};

/**
 * Save auth data to localStorage
 */
export const saveAuthData = (user, token, refreshToken) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
    }
};

/**
 * Clear auth data from localStorage
 */
export const clearAuthData = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
};

/**
 * Update user data in localStorage
 */
export const updateUser = (userData) => {
    const currentUser = getUser();
    const updatedUser = { ...currentUser, ...userData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
};
