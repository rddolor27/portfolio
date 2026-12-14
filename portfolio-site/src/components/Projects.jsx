import React, { useRef, useEffect, useContext } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

import TechChip from './TechChip';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const TechList = ({ tech, label, className }) => (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label={label}>
        {tech.map((name) => (
            <TechChip key={name} name={name} as="li" />
        ))}
    </ul>
);

// The featured project: its screenshot on the brand stage (a link to the live demo), then its actions
const FeaturedProject = ({ project }) => {
    const live = project.links?.Live;
    const code = project.links?.GitHub;
    const Stage = live ? 'a' : 'div';

    return (
        <article className="work-card feature">
            <Stage
                className="stage"
                {...(live && {
                    href: live,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    'aria-label': `Open the ${project.name} live demo`,
                })}
            >
                <span className="shape stage-circle loop" aria-hidden="true" />
                <span className="shape stage-pill loop" aria-hidden="true" />
                <img src={project.cover} alt={project.coverAlt} />
            </Stage>
            <div className="feature-body">
                {project.label && <span className="tag-pill mb-3.5 self-start">{project.label}</span>}
                <h3 className="h-card text-[clamp(26px,2.6vw,32px)] [font-stretch:118%]">{project.name}</h3>
                <p className="mt-3.5 text-muted-foreground">{project.summary}</p>
                <TechList tech={project.tech} label={`Built with`} className="mt-5" />
                {(live || code) && (
                    <div className="mt-7 flex flex-wrap gap-3">
                        {live && (
                            <a
                                href={live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(buttonVariants({ variant: 'brand', size: 'xl' }), 'max-md:w-full')}
                            >
                                <ExternalLink className="h-[18px] w-[18px]" aria-hidden="true" />
                                Open the live demo
                            </a>
                        )}
                        {code && (
                            <a
                                href={code}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(buttonVariants({ variant: 'soft', size: 'xl' }), 'max-md:w-full')}
                            >
                                <FaGithub className="h-[18px] w-[18px]" aria-hidden="true" />
                                Read the code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
};

// A smaller project: its screenshot (or its icon) on a colour stage, name, summary, tools, live site and source code
const ProjectCard = ({ project }) => {
    const live = project.links?.Live;
    const code = project.links?.GitHub;
    const Icon = project.icon;

    return (
        <article className={cn('work-card proj', project.hue)}>
            <div className="stage">
                {project.cover ? (
                    <img src={project.cover} alt={project.coverAlt} loading="lazy" />
                ) : (
                    <span className="stage-icon" aria-hidden="true">
                        {Icon && <Icon />}
                    </span>
                )}
            </div>
            <div className="proj-body">
                {project.label && <span className="tag-pill self-start">{project.label}</span>}
                <h3 className="h-card">{project.name}</h3>
                {project.points ? (
                    <ul className="job-points proj-points">
                        {project.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                ) : (
                    <p>{project.summary}</p>
                )}
                <TechList tech={project.tech} label={`${project.name} is built with`} className="mt-auto pt-2.5" />
                {(live || code) && (
                    <div className="mt-1.5 flex flex-wrap gap-2.5">
                        {live && (
                            <a href={live} target="_blank" rel="noopener noreferrer" className="social-pill">
                                <ExternalLink className="h-[18px] w-[18px]" aria-hidden="true" />
                                Live site
                            </a>
                        )}
                        {code && (
                            <a href={code} target="_blank" rel="noopener noreferrer" className="social-pill">
                                <FaGithub className="h-[18px] w-[18px]" aria-hidden="true" />
                                Source code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
};

const Projects = (data) => {
    const { setInProjectsSection } = useContext(AppContext);

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInProjectsSection(isVisible);
    }, [isVisible, setInProjectsSection]);

    const shown = data.project.projects.filter((project) => !project.hidden);
    const featured = shown.filter((project) => project.featured);
    const others = shown.filter((project) => !project.featured);

    return (
        <section ref={ref} id="projects-section" className="section-pad">
            <div className="wrap">
                <h2 className="h-section h-section-bar">Selected work</h2>
                <div className="work-grid">
                    {featured.map((project) => (
                        <FeaturedProject key={project.name} project={project} />
                    ))}
                    {others.map((project) => (
                        <ProjectCard key={project.name} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
