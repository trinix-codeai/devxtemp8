import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLoginMutation } from '../../store/api/authApi';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [login, { isLoading }] = useLoginMutation();
    const { loginAs } = useAuth(); // The mock context

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        if (!email || !password) return;

        try {
            // Calling the mock RTK query mutation
            const result = await login({ email, password }).unwrap();

            // Update global context
            loginAs(result.user.role);

            // Redirect based on role
            if (result.user.role === 'Admin') navigate('/admin');
            else if (result.user.role === 'Agent') navigate('/admin/dashboard'); // Use agent specific route if exists
            else navigate('/dashboard'); // Customer dashboard

        } catch (err: any) {
            console.error('Login failed', err);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-warm-gray">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-navy">Welcome back</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in to your account
                    </p>
                </div>

                {/* Demo login helper */}
                <div className="bg-teal/10 p-4 rounded-xl mb-6 text-sm text-teal-800 border border-teal/20">
                    <p className="font-bold mb-1">Demo Credentials:</p>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Customer: <code>user@example.com</code></li>
                        <li>Admin: <code>admin@example.com</code></li>
                        <li>Agent: <code>agent@example.com</code></li>
                    </ul>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="relative">
                        <Input
                            label="Email Address"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                        />
                        <div className="absolute top-[34px] right-3">
                            <Mail className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>

                    <div className="relative">
                        <Input
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                        <div className="absolute top-[34px] right-3">
                            <Lock className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-teal focus:ring-teal border-gray-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                Remember me
                            </label>
                        </div>

                        <div className="text-sm">
                            <a href="#" className="font-medium text-teal hover:text-navy">
                                Forgot password?
                            </a>
                        </div>
                    </div>

                    <div>
                        <Button
                            type="submit"
                            className="w-full"
                            isLoading={isLoading}
                        >
                            Sign in
                        </Button>
                    </div>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-medium text-teal hover:text-navy transition-colors">
                            Sign up now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
