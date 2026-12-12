import React, { useContext, useEffect, useMemo, useRef } from 'react';

import profile from '../data/profile';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';

// Splits the statement into words and marks the ones that belong to the highlighted phrase
const toWords = (statement, highlight) => {
    const words = statement.split(' ');
    const hi = highlight.split(' ');
    const start = words.findIndex((_, i) => hi.every((w, k) => words[i + k] === w));
    return words.map((text, i) => ({ text, hi: start >= 0 && i >= start && i < start + hi.length }));
};

// "About me": the bio's first two sentences set large. Each word turns from grey to ink as the paragraph
// crosses the middle of the screen (scroll-driven, CSS only); the rest of the bio follows as a paragraph.
const Bio = () => {
    const { setInBioSection } = useContext(AppContext);

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInBioSection(isVisible);
    }, [isVisible, setInBioSection]);

    const { statement, highlight, more } = profile.bio;
    const words = useMemo(() => toWords(statement, highlight), [statement, highlight]);

    return (
        <section ref={ref} id="bio-section" className="section-pad">
            <div className="wrap">
                <h2 className="h-section h-section-bar">About me</h2>
                <p className="statement">
                    {words.map(({ text, hi }, i) => (
                        <React.Fragment key={i}>
                            <span className={hi ? 'word is-hi' : 'word'} style={{ '--i': i }}>
                                {text}
                            </span>{' '}
                        </React.Fragment>
                    ))}
                </p>
                <p className="mt-7 max-w-[62ch] text-lg text-muted-foreground">{more}</p>
            </div>
        </section>
    );
};

export default Bio;
