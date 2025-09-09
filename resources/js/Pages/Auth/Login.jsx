import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: 'demo@example.com', // Pre-filled for demo
        password: 'password',      // Pre-filled for demo
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // For now, just redirect to dashboard since we don't have auth backend
        window.location.href = '/';

        // Uncomment when auth backend is ready
        // post(route('login.attempt'));
    };

    return (
        <GuestLayout>
            <div className="text-center mb-4">
                <h5 className="text-muted">Demo Mode</h5>
                <p className="small text-muted">Authentication backend not yet implemented</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        id="email"
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoFocus
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        id="password"
                        type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                <div className="mb-3 form-check">
                    <input
                        id="remember"
                        type="checkbox"
                        className="form-check-input"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="remember">
                        Remember me
                    </label>
                </div>

                <div className="d-grid">
                    <button type="submit" className="btn btn-primary" disabled={processing}>
                        {processing ? 'Logging in...' : 'Login'}
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
