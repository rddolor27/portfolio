import React, { useRef, useEffect, useContext } from 'react';

import skillGroups from '../data/skillsData';
import TechChip from './TechChip';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';
import { cn } from '@/lib/utils';

// Six cards of tools, each group with its own icon and colour
const Skills = () => {
    const { setInSkillsSection } = useContext(AppContext);

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInSkillsSection(isVisible);
    }, [isVisible, setInSkillsSection]);

    return (
        <section ref={ref} id="skills-section" className="section-pad">
            <div className="wrap">
                <h2 className="h-section h-section-bar">Tools I use</h2>
                <div className="tool-grid">
                    {skillGroups.map(({ name, hue, Icon, items }) => (
                        <div key={name} className={cn('tool-card', hue)}>
                            <h3 className="tool-name">
                                <span className="key-tile" aria-hidden="true">
                                    <Icon />
                                </span>
                                {name}
                            </h3>
                            <ul className="flex flex-wrap gap-2">
                                {items.map((item) => (
                                    <TechChip key={item} name={item} as="li" />
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
