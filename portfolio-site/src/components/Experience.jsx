import React, { useRef, useEffect, useContext } from 'react';
import { Download, GraduationCap } from 'lucide-react';

import experience, { education } from '../data/experienceData';
import profile from '../data/profile';
import TechChip from './TechChip';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Each job takes the next hue along the timeline. Class names stay whole so Tailwind keeps them.
const HUES = [
    { className: 'hue-blue', fill: 'var(--blue)' },
    { className: 'hue-cyan', fill: 'var(--cyan)' },
    { className: 'hue-green', fill: 'var(--green)' },
];

const Experience = () => {
    const { setInExperienceSection } = useContext(AppContext);

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInExperienceSection(isVisible);
    }, [isVisible, setInExperienceSection]);

    return (
        <section ref={ref} id="experience-section" className="section-pad">
            <div className="wrap">
                <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
                    <h2 className="h-section h-section-bar">Experience</h2>
                    <a
                        href={profile.resume}
                        download={profile.resumeFileName}
                        className={cn(buttonVariants({ variant: 'soft', size: 'xl' }), 'max-md:w-full')}
                    >
                        <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                        Download résumé
                        <span className="font-normal text-muted-foreground">{profile.resumeSize}</span>
                    </a>
                </div>

                <ol className="jobs">
                    {experience.map((job, i) => (
                        <li
                            key={`${job.company}-${job.period}`}
                            className={cn('job', HUES[i % HUES.length].className)}
                            style={{ '--next': HUES[(i + 1) % HUES.length].fill }}
                        >
                            <div>
                                <span className="job-when">{job.period}</span>
                                <h3 className="h-card mt-4">{job.role}</h3>
                                <p className="mt-1 text-[17px] font-[560] text-link">{job.company}</p>
                                <ul className="mt-3.5 flex flex-wrap gap-2">
                                    {[job.type, job.setting, job.location].map((tag) => (
                                        <li key={tag} className="tag-pill">{tag}</li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <ul className="job-points">
                                    {job.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <ul className="mt-5 flex flex-wrap gap-2 pl-5" aria-label={`Tools used at ${job.company}`}>
                                    {job.tech.map((name) => (
                                        <TechChip key={name} name={name} as="li" />
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="edu hue-coral">
                    <span className="edu-icon" aria-hidden="true">
                        <GraduationCap className="h-[26px] w-[26px]" />
                    </span>
                    <div>
                        <h3 className="h-card">Education</h3>
                        <p className="mt-1 text-[17px] font-[560]">{education.degree}</p>
                        <p className="text-muted-foreground">{education.school}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
