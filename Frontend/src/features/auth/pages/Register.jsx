import { Link, useNavigate } from 'react-router'
import { RiSparkling2Line } from '@remixicon/react'
import { AuthCard } from '@/components/application/auth/auth-card'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
    const { loading, handleRegister } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (formData) => {
        await handleRegister({
            username: formData.get('name'),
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
                <p className="mb-4 text-caption-1-semibold uppercase tracking-[0.18em] text-accent-700">A smarter way to get ready</p>
                <h1 className="max-w-xl text-display-2-semibold text-text-primary">Make your experience your <span className="text-accent-700">advantage.</span></h1>
                <p className="mt-5 max-w-lg text-body-large text-text-secondary">Create your account and get interview prep shaped around the role you want.</p>
                <div className="auth-quote mt-12 max-w-xl rounded-3xl border border-border-button-default bg-background-primary-default p-6">
                    <span className="text-caption-1-semibold uppercase tracking-[0.15em] text-accent-700">Built around you</span>
                    <p className="mt-3 text-headline-medium text-text-primary">One role. One clear plan. A more confident you.</p>
                    <p className="mt-2 text-body-regular text-text-secondary">Get practical questions, skill gaps, and a day-by-day path to prepare.</p>
                </div>
            </section>
            <section className="auth-card-wrap mx-auto w-full max-w-md">
                <AuthCard
                    mode="signup"
                    title="Create your account"
                    description="Let’s get you ready for the role you want."
                    logo={<span className="auth-card-icon grid size-12 place-items-center rounded-2xl bg-accent-50 text-accent-700"><RiSparkling2Line size={24} /></span>}
                    providers={[]}
                    switchHref="/login"
                    onSubmit={handleSubmit}
                    passwordProps={{ autoComplete: 'new-password', minLength: 8 }}
                    status={loading ? <span className="text-caption-1-regular text-text-secondary">Creating your account…</span> : undefined}
                    terms={<>By creating an account, you agree to use InterviewAI responsibly.</>}
                />
                <p className="mt-5 text-center text-caption-1-regular text-text-tertiary">Free to start · Your profile stays yours</p>
            </section>
        </main>
    )
}

export default Register
