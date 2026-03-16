import { createContext, useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { setCredentials, logout as logoutAction } from '../store/slices/authSlice';
import type { User } from '../types/user.types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    loginAs: (role: User['role']) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const dispatch = useDispatch();
    const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
    const [isLoading, setIsLoading] = useState(true);

    // Load from local storage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('mockUser');
        const storedToken = localStorage.getItem('mockToken');

        if (storedUser && storedToken) {
            try {
                dispatch(setCredentials({
                    user: JSON.parse(storedUser),
                    token: storedToken
                }));
            } catch (e) {
                console.error('Failed to parse stored user');
            }
        }
        setIsLoading(false);
    }, [dispatch]);

    const loginAs = (role: User['role']) => {
        const mockUser: User = {
            id: `u-${Date.now()}`,
            name: `Test ${role}`,
            email: `${role.toLowerCase()}@example.com`,
            role,
        };
        const mockToken = `mock-token-${role}`;

        localStorage.setItem('mockUser', JSON.stringify(mockUser));
        localStorage.setItem('mockToken', mockToken);

        dispatch(setCredentials({ user: mockUser, token: mockToken }));
    };

    const logout = () => {
        localStorage.removeItem('mockUser');
        localStorage.removeItem('mockToken');
        dispatch(logoutAction());
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, loginAs, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
