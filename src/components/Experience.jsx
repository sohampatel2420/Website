import React, { useEffect, useRef, useState } from 'react';

const EXPERIENCE = [
    {
        id: '01',
        role: 'AI Engineer',
        company: 'D&V Business Consulting',
        period: 'April 2026 – December 2026',
        points: [
            <>Built and deployed a <strong>Lead Management System</strong> (Python, FastAPI, Next.js) in six weeks on zero-cost infrastructure; captured 20 leads, 5 converted to paying clients.</>,
            <>Co-developed an <strong>Agreement Management System</strong> (Python, Next.js, PostgreSQL) in six weeks, managing 200–250 agreements with automated expiry and renewal alerts.</>,
            <>Developed a subscription-based, <strong>multi-tenant HRMS SaaS</strong> with RBAC: Recruitment, Employees, Attendance, Leave, Payroll, Performance, Onboarding and Analytics.</>,
            <>Built a <strong>Manufacturing ERP</strong> (Production, Purchase, Accounts) from on-site workflow analysis, plus a demo ERP for prospective clients.</>,
        ],
        tags: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'RBAC', 'SaaS'],
    },
    {
        id: '02',
        role: 'Data Science Trainee',
        company: 'TOPS Technologies',
        period: 'June 2024 – December 2025',
        points: [
            <>Built regression and classification models (Python, Scikit-learn) on real-world datasets, with pipelines for cleaning, feature engineering, training and evaluation.</>,
            <>Completed ML, NLP and Generative AI projects.</>,
        ],
        tags: ['Python', 'Scikit-learn', 'Pandas', 'NLP', 'GenAI'],
    },
];

const ExperienceItem = ({ job }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.15 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-12 border-t border-white/10 transition-all duration-1000 ease-out
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
        >
            {/* Left: meta */}
            <div className="md:col-span-4 space-y-3">
                <span className="block font-mono text-sm text-white/30">{job.id}</span>
                <span className="block text-[11px] tracking-[0.25em] text-white/40 uppercase">{job.period}</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{job.role}</h3>
                <p className="text-lg text-gray-400 font-light">{job.company}</p>
            </div>

            {/* Right: details */}
            <div className="md:col-span-8 space-y-6">
                <ul className="space-y-4">
                    {job.points.map((point, i) => (
                        <li key={i} className="flex gap-4 text-gray-400 leading-relaxed [&_strong]:text-white [&_strong]:font-semibold">
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-wrap gap-3 pt-2">
                    {job.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs font-mono uppercase tracking-wider border border-zinc-800 px-3 py-1.5 rounded-full text-zinc-400 backdrop-blur-sm bg-black/20"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Experience = () => {
    return (
        <section id="experience" className="relative w-full py-24 md:py-32 px-6 md:px-12 lg:px-24 z-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-px bg-white/30" />
                    <span className="text-[10px] tracking-[0.4em] font-light text-white/50 uppercase">
                        Professional Experience
                    </span>
                </div>

                <h2
                    className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight uppercase mb-16"
                    style={{ fontFamily: '"Orbitron", sans-serif' }}
                >
                    WHERE I'VE{' '}
                    <span style={{ color: 'transparent', WebkitTextStroke: '2px #ffffff' }}>WORKED.</span>
                </h2>

                <div className="border-b border-white/10">
                    {EXPERIENCE.map((job) => (
                        <ExperienceItem key={job.id} job={job} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
