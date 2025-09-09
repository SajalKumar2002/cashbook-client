import { Head, Form } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

export default function Login() {
    return (
        <GuestLayout>
            <Head title="Login" />
            <div className="login-box">
                <div className="login-header">
                    <h2>Secure Login</h2>
                </div>

                <Form className="login-form" method="post" action={route('login.attempt')}>
                    {({ errors, processing }) => (
                        <>
                            <div className="form-field">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    className={errors.email ? 'form-input error' : 'form-input'}
                                    autoComplete="username"
                                    autoFocus
                                    required
                                    placeholder='Enter your email address'
                                />
                                {errors.email && <div className="error-text">{errors.email}</div>}
                            </div>

                            <div className="form-field">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    className={errors.password ? 'form-input error' : 'form-input'}
                                    autoComplete="current-password"
                                    required
                                    placeholder='********'
                                />
                                {errors.password && <div className="error-text">{errors.password}</div>}
                            </div>

                            <div className="remember-option">
                                <input
                                    id="remember"
                                    type="checkbox"
                                    name="remember"
                                />
                                <label htmlFor="remember">Remember me</label>
                            </div>

                            <button
                                type="submit"
                                className="submit-button"
                                disabled={processing}
                            >
                                {processing ? 'Signing In...' : 'Sign In'}
                            </button>
                        </>
                    )}
                </Form>
            </div>
        </GuestLayout>
    );
}
