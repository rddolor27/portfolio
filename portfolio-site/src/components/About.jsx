import React, { useEffect, useRef, useContext } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

import DeveloperPhoto from '../assets/images/Dev_Photo.jpeg';
import profile from '../data/profile';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1];

// The hero: name, role, line, the two main actions and the portrait. It enters once on load.
const About = () => {
    const { setInAboutSection } = useContext(AppContext);
    const reduce = useReducedMotion();

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInAboutSection(isVisible);
    }, [isVisible, setInAboutSection]);

    const container = {
        hidden: {},
        show: { transition: { staggerChildren: 0.05, delayChildren: 0.02 } },
    };
    const item = {
        hidden: { opacity: 0, y: reduce ? 0 : 10 },
        show: { opacity: 1, y: 0, transition: { ease: EASE_OUT, duration: reduce ? 0.3 : 0.64 } },
    };

    return (
        <section ref={ref} id="about-section" className="pb-[clamp(64px,8vw,104px)] pt-[clamp(40px,6vw,80px)]">
            <div className="wrap grid items-center gap-[clamp(40px,7vw,96px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                <motion.div variants={container} initial="hidden" animate="show">
                    <motion.h1 variants={item} className="hero-name">
                        {profile.name}
                    </motion.h1>
                    <motion.p
                        variants={item}
                        className="mt-7 text-[clamp(22px,2.4vw,28px)] font-[580] leading-[1.3] tracking-[-0.01em] [font-stretch:108%]"
                    >
                        {profile.role}
                    </motion.p>
                    <motion.p variants={item} className="mt-1.5 text-[clamp(18px,1.8vw,20px)] text-muted-foreground">
                        {profile.tagline}
                    </motion.p>

                    <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
                        <a
                            href={`mailto:${profile.email}`}
                            className={cn(buttonVariants({ variant: 'brand', size: 'xl' }), 'max-md:w-full')}
                        >
                            <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                            Email me
                        </a>
                        <a
                            href={profile.resume}
                            download={profile.resumeFileName}
                            className={cn(buttonVariants({ variant: 'soft', size: 'xl' }), 'max-md:w-full')}
                        >
                            <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                            Download résumé
                            <span className="font-normal text-muted-foreground">{profile.resumeSize}</span>
                        </a>
                    </motion.div>

                    <motion.div variants={item} className="mt-5 flex flex-wrap gap-2.5">
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-pill">
                            <FaGithub className="h-[18px] w-[18px]" aria-hidden="true" />
                            GitHub
                        </a>
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill">
                            <FaLinkedinIn className="h-[18px] w-[18px]" aria-hidden="true" />
                            LinkedIn
                        </a>
                    </motion.div>
                </motion.div>

                <div className="hero-art">
                    <span className="shape shape-block" aria-hidden="true" />
                    <figure className="portrait">
                        <img src={DeveloperPhoto} alt="Portrait of Rd Dolor" />
                    </figure>
                    <span className="shape shape-circle loop" aria-hidden="true" />
                    <span className="shape shape-pill loop" aria-hidden="true" />
                    <span className="shape shape-quarter loop" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
};

export default About;
