import { Link, useNavigate } from 'react-router'
import { RiSparkling2Line } from '@remixicon/react'
import { AuthCard } from '@/components/application/auth/auth-card'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (formData) => {
        await handleLogin({
            email: formData.get('email'),
            password: formData.get('password'),
        })
        navigate('/')
    }

    return (
        <main className="auth-shell grid min-h-screen items-center gap-8 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.78fr)] lg:gap-16 lg:px-16">
            <section className="auth-story mx-auto flex w-full max-w-2xl flex-col justify-center">
                <Link to="/login" className="brand-lockup mb-16 inline-flex w-fit items-center gap-3 text-text-primary no-underline">
                    <span className="brand-mark grid size-11 place-items-center rounded-2xl bg-accent-600 text-text-white shadow-md"><RiSparkling2Line size={23} /></span>
                    <span className="text-title-3-semibold">Interview<span className="text-accent-700">AI</span></span>
                </Link>
                <p className="mb-4 text-caption-1-semibold uppercase tracking-[0.18em] text-accent-700">Your next opportunity starts here</p>
                <h1 className="max-w-xl text-display-2-semibold text-text-primary">Walk into your next interview <span className="text-accent-700">ready.</span></h1>
                <p className="mt-5 max-w-lg text-body-large text-text-secondary">Turn your experience and a job description into a focused, personal preparation plan.</p>
                <div className="auth-proof mt-12 grid max-w-xl grid-cols-3 gap-3">
                    <div><strong>01</strong><span>Match your skills</span></div>
                    <div><strong>02</strong><span>Practice with purpose</span></div>
                    <div><strong>03</strong><span>Show up confident</span></div>
                </div>
            </section>
            <section className="auth-card-wrap mx-auto w-full max-w-md">
                <AuthCard
                    mode="signin"
                    title="Welcome back"
                    description="Sign in to continue preparing for what’s next."
                    logo={<span className="auth-card-icon grid size-12 place-items-center rounded-2xl bg-accent-50 text-accent-700"><RiSparkling2Line size={24} /></span>}
                    providers={[]}
                    switchHref="/register"
                    onSubmit={handleSubmit}
                    passwordProps={{ autoComplete: 'current-password' }}
                    status={loading ? <span className="text-caption-1-regular text-text-secondary">Signing you in…</span> : undefined}
                />
                <p className="mt-5 text-center text-caption-1-regular text-text-tertiary">Secure sign in · Your profile stays yours</p>
            </section>
        </main>
    )
}

export default Login
