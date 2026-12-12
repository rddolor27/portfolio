import React, { createContext, useEffect, useState } from 'react';

export const AppContext = createContext([]);

const readMotionPaused = () => {
    try {
        return localStorage.getItem('hs_motion') === 'paused';
    } catch {
        return false;
    }
};

export const AppStateProvider = ({ children }) => {
    const [inAboutSection, setInAboutSection] = useState(true);
    const [inBioSection, setInBioSection] = useState(false);
    const [inExperienceSection, setInExperienceSection] = useState(true);
    const [inSkillsSection, setInSkillsSection] = useState(true);
    const [inProjectsSection, setInProjectsSection] = useState(true);
    const [inContactsSection, setInContactsSection] = useState(true);

    // Pauses the moving background and every looping animation; remembered between visits
    const [motionPaused, setMotionPaused] = useState(readMotionPaused);

    useEffect(() => {
        document.documentElement.classList.toggle('motion-paused', motionPaused);
        try {
            localStorage.setItem('hs_motion', motionPaused ? 'paused' : 'on');
        } catch {
            // storage unavailable: the choice lasts for this visit only
        }
    }, [motionPaused]);

    return (
        <AppContext.Provider value={
            {
                inAboutSection, setInAboutSection,
                inBioSection, setInBioSection,
                inExperienceSection, setInExperienceSection,
                inSkillsSection, setInSkillsSection,
                inProjectsSection, setInProjectsSection,
                inContactsSection, setInContactsSection,
                motionPaused, setMotionPaused,
            }
        }>
            {children}
        </AppContext.Provider>
    );
};
