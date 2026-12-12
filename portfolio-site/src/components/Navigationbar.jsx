import React, { useContext, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { Moon, Pause, Play, Sun } from 'lucide-react';

import { AppContext } from '../providers/AppStateProvider';
import useThemeSwitcher from '../hooks/useThemeSwitcher';
import { cn } from '@/lib/utils';

// Height of the sticky header, so a link scrolls its section to just below it
const HEADER_OFFSET = -58;

const NAV_LINKS = [
    { to: 'about-section', label: 'About', activeKeys: ['inAboutSection', 'inBioSection'] },
    { to: 'experience-section', label: 'Experience', activeKeys: ['inExperienceSection'] },
    { to: 'projects-section', label: 'Projects', activeKeys: ['inProjectsSection'] },
    { to: 'skills-section', label: 'Skills', activeKeys: ['inSkillsSection'] },
    { to: 'contacts-section', label: 'Connect', activeKeys: ['inContactsSection'] },
];

// The 2024 header format: links in alternating tabs (rising from the bottom edge, hanging from the top)
// inside a frame at the content edges. The tab of the section on screen turns blue.
function Navigationbar() {
    const appState = useContext(AppContext);
    const { motionPaused, setMotionPaused } = appState;
    const [theme, toggleTheme] = useThemeSwitcher();
    const navRef = useRef(null);

    const active = NAV_LINKS.find(({ activeKeys }) => activeKeys.some((key) => appState[key]))?.to;

    // On phones the tabs scroll sideways; keep the active one in view
    useEffect(() => {
        const nav = navRef.current;
        const tab = nav?.querySelector('.is-active');
        if (!nav || !tab || nav.scrollWidth <= nav.clientWidth) return;
        nav.scrollTo({ left: tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }, [active]);

    return (
        <header className="tab-header">
            <div className="tab-frame">
                <div className="tab-row">
                    <nav ref={navRef} aria-label="Sections" className="tab-nav">
                        {NAV_LINKS.map(({ to, label }) => (
                            <Link
                                key={to}
                                to={to}
                                href={`#${to}`}
                                smooth={true}
                                duration={500}
                                offset={HEADER_OFFSET}
                                aria-current={active === to ? 'location' : undefined}
                                className={cn('tab', active === to && 'is-active')}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <div className="tab-tools">
                        <button
                            type="button"
                            onClick={() => setMotionPaused((paused) => !paused)}
                            aria-label={motionPaused ? 'Play background motion' : 'Pause background motion'}
                            className="round-btn"
                        >
                            {motionPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                        </button>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                            className="round-btn"
                        >
                            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navigationbar;
