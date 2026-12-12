import React, { useContext, useEffect, useRef } from 'react';

import profile from '../data/profile';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';

// "About me": the bio's first two sentences set large, the rest as a normal paragraph
const Bio = () => {
    const { setInBioSection } = useContext(AppContext);

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInBioSection(isVisible);
    }, [isVisible, setInBioSection]);

    const { statement, highlight, more } = profile.bio;
    const [before, after] = statement.split(highlight);

    return (
        <section ref={ref} id="bio-section" className="section-pad">
            <div className="wrap">
                <h2 className="h-section h-section-bar">About me</h2>
                <p className="statement">
                    {before}
                    <span className="text-link">{highlight}</span>
                    {after}
                </p>
                <p className="mt-7 max-w-[62ch] text-lg text-muted-foreground">{more}</p>
            </div>
        </section>
    );
};

export default Bio;
