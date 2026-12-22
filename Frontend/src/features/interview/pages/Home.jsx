import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { RiArrowRightLine, RiFileTextLine, RiLogoutBoxRLine, RiSparkling2Line, RiUploadCloud2Line } from '@remixicon/react'
import { Badge } from '@/components/base/badges/badge'
import { Button } from '@/components/base/buttons/button'
import { Input } from '@/components/base/input/input'
import { Textarea } from '@/components/base/textarea/textarea'
import { useAuth } from '../../auth/hooks/useAuth'
import { useInterview } from '../hooks/useInterview.js'

const Home = () => {
    const { loading, generateReport, reports } = useInterview()
    const { user, handleLogout } = useAuth()
    const [jobTitle, setJobTitle] = useState('')
    const [jobDescription, setJobDescription] = useState('')
    const [selfDescription, setSelfDescription] = useState('')
    const [resumeFile, setResumeFile] = useState(null)
    const resumeInputRef = useRef(null)
    const navigate = useNavigate()

    const handleGenerateReport = async (event) => {
        event.preventDefault()
        const fullJobDescription = jobTitle.trim() ? `${jobTitle.trim()}\n\n${jobDescription}` : jobDescription
        const report = await generateReport({ jobDescription: fullJobDescription, selfDescription, resumeFile })
        if (report?._id) navigate(`/interview/${report._id}`)
    }

    const handleSignOut = async () => {
        await handleLogout()
        navigate('/login')
    }

    return (
        <main className="home-shell min-h-screen bg-background-full text-text-primary">
            <header className="home-nav mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                <a href="/" className="brand-lockup inline-flex items-center gap-3 text-text-primary no-underline">
                    <span className="brand-mark grid size-10 place-items-center rounded-xl bg-accent-600 text-text-white"><RiSparkling2Line size={21} /></span>
                    <span className="text-title-3-semibold">Interview<span className="text-accent-700">AI</span></span>
                </a>
                <div className="flex items-center gap-3">
                    <span className="hidden text-body-2-medium text-text-secondary sm:inline">{user?.username ? `Hi, ${user.username}` : 'Your interview workspace'}</span>
                    <Button variant="secondary" size="small" leadingIcon={RiLogoutBoxRLine} onClick={handleSignOut}>Sign out</Button>
                </div>
            </header>

            <section className="home-content mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pb-12 pt-7 sm:px-8 lg:pt-12">
                <div className="home-intro flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="max-w-3xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-button-default bg-background-primary-default px-3 py-1.5 text-caption-1-semibold text-text-secondary">
                            Interview prep
                        </div>
                        <h1 className="text-display-2-semibold text-text-primary">Let’s get you ready for <span className="text-accent-700">this role.</span></h1>
                        <p className="mt-3 max-w-2xl text-body-large text-text-secondary">Paste the job post, add your resume or a few notes about your experience, and we’ll put together a prep plan.</p>
                    </div>
                </div>

                <form onSubmit={handleGenerateReport} className="home-grid grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.8fr)]">
                    <section className="workspace-card flex flex-col gap-6 rounded-3xl border border-border-button-default bg-background-primary-default p-5 shadow-xs sm:p-8">
                        <div className="section-heading flex items-start gap-4">
                            <span className="section-icon grid size-11 shrink-0 place-items-center rounded-2xl bg-accent-50 text-accent-700"><RiFileTextLine size={22} /></span>
                            <div>
                                <h2 className="text-title-3-semibold text-text-primary">The job you’re applying for</h2>
                                <p className="mt-1 text-body-regular text-text-secondary">Paste the job post here so we can tailor your questions to it.</p>
                            </div>
                        </div>

                        <Input
                            label="Job title"
                            name="jobTitle"
                            placeholder="e.g. Product Designer, Frontend Engineer"
                            leadingIcon={RiFileTextLine}
                            value={jobTitle}
                            onChange={setJobTitle}
                        />
                        <Textarea
                            label="Job description"
                            name="jobDescription"
                            placeholder="Paste the job description here…"
                            rows={7}
                            resize="vertical"
                            maxLength={5000}
                            showCount
                            value={jobDescription}
                            onChange={setJobDescription}
                            isRequired
                        />

                        <div className="home-divider flex items-center gap-3 text-caption-1-medium text-text-tertiary"><span />YOUR BACKGROUND<span /></div>

                        <div className="profile-options grid gap-4 sm:grid-cols-2">
                            <div className="profile-option rounded-2xl border border-border-button-default bg-background-secondary-default p-4">
                                <div className="mb-3 flex items-center justify-between gap-2">
                                    <span className="text-body-medium text-text-primary">Resume</span>
                                    <Badge color="neutral">PDF</Badge>
                                </div>
                                <input
                                    ref={resumeInputRef}
                                    className="sr-only"
                                    type="file"
                                    id="resume"
                                    name="resume"
                                    accept=".pdf,application/pdf"
                                    onChange={(event) => setResumeFile(event.target.files?.[0] ?? null)}
                                />
                                <button type="button" className="resume-picker flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-button-default bg-background-primary-default px-4 py-5 text-center transition hover:border-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring" onClick={() => resumeInputRef.current?.click()}>
                                    <span className="grid size-10 place-items-center rounded-xl bg-accent-50 text-accent-700"><RiUploadCloud2Line size={21} /></span>
                                    <span className="text-body-2-medium text-text-primary">{resumeFile ? resumeFile.name : 'Choose a resume PDF'}</span>
                                    <span className="text-caption-1-regular text-text-tertiary">Up to 3 MB · PDF</span>
                                </button>
                            </div>
                            <div className="profile-option rounded-2xl border border-border-button-default bg-background-secondary-default p-4">
                                <div className="mb-3 flex items-center justify-between gap-2">
                                    <span className="text-body-medium text-text-primary">Quick intro</span>
                                    <span className="text-caption-1-regular text-text-tertiary">Optional if you add a resume</span>
                                </div>
                                <Textarea
                                    aria-label="Quick self-description"
                                    name="selfDescription"
                                    placeholder="What have you worked on? What would you like to get better at?"
                                    rows={5}
                                    resize="vertical"
                                    value={selfDescription}
                                    onChange={setSelfDescription}
                                    className="h-full"
                                />
                            </div>
                        </div>
                        <p className="text-caption-1-regular text-text-tertiary">Add a resume PDF or write a few notes about your experience.</p>

                        <div className="generate-row flex flex-col gap-4 border-t border-separator-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-body-2-regular text-text-secondary">We’ll put together questions and a short list of things to review.</p>
                            <Button type="submit" trailingIcon={RiArrowRightLine} disabled={loading || !jobDescription.trim() || (!resumeFile && !selfDescription.trim())}>
                                {loading ? 'Building your plan…' : 'Build my interview plan'}
                            </Button>
                        </div>
                    </section>

                    <aside className="home-aside flex flex-col gap-5">
                        <div className="aside-highlight relative overflow-hidden rounded-3xl bg-background-secondary-default p-6 sm:p-7">
                            <div className="relative z-10">
                                <p className="text-body-medium text-accent-700">Your prep plan</p>
                                <h2 className="mt-2 max-w-xs text-title-2-semibold text-text-primary">Here’s what we’ll put together</h2>
                                <ul className="prep-list mt-5 flex flex-col gap-3 text-body-regular text-text-secondary">
                                    <li><span>✓</span> Questions based on the job post</li>
                                    <li><span>✓</span> Skills worth brushing up on</li>
                                    <li><span>✓</span> A plan for the days ahead</li>
                                </ul>
                            </div>
                        </div>

                        <section className="recent-card rounded-3xl border border-border-button-default bg-background-primary-default p-5 sm:p-6">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-headline-medium text-text-primary">Your plans</h2>
                                    <p className="mt-1 text-body-2-regular text-text-secondary">Open one to keep going.</p>
                                </div>
                                <span className="recent-count grid size-9 place-items-center rounded-xl bg-background-secondary-default text-body-2-semibold text-text-secondary">{reports.length}</span>
                            </div>
                            {reports.length ? (
                                <ul className="recent-list flex flex-col gap-2">
                                    {reports.slice(0, 4).map((report) => (
                                        <li key={report._id}>
                                            <button type="button" className="recent-item flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-background-secondary-default" onClick={() => navigate(`/interview/${report._id}`)}>
                                                <span className="min-w-0">
                                                    <strong className="block truncate text-body-medium text-text-primary">{report.title || 'Interview plan'}</strong>
                                                    <span className="mt-1 block text-caption-1-regular text-text-tertiary">{new Date(report.createdAt).toLocaleDateString()}</span>
                                                </span>
                                                <span className="shrink-0 rounded-full bg-background-secondary-default px-2.5 py-1 text-caption-1-semibold text-accent-700">{report.matchScore}% match</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="empty-reports rounded-2xl bg-background-secondary-default px-4 py-5 text-center">
                                    <p className="text-body-2-medium text-text-primary">Nothing here yet.</p>
                                    <p className="mt-1 text-caption-1-regular text-text-secondary">Your plans will show up here after you make one.</p>
                                </div>
                            )}
                        </section>
                        <p className="px-2 text-center text-caption-1-regular text-text-tertiary">Your details are saved with each plan so you can come back to it.</p>
                    </aside>
                </form>
                <footer className="home-footer flex flex-col items-center justify-between gap-3 border-t border-separator-border pt-5 text-caption-1-regular text-text-tertiary sm:flex-row">
                    <span>InterviewAI</span>
                    <span>Your interview plans, all in one place.</span>
                </footer>
            </section>
        </main>
    )
}

export default Home
