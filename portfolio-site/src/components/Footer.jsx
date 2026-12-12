import React from 'react';

import profile from '../data/profile';

// One dot for each supporting hue
const SPECTRUM = ['--blue', '--cyan', '--green', '--lime', '--amber', '--coral'];

const Footer = () => (
    <footer className="pb-10 pt-7 text-[15px] text-muted-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-3.5">
            <span className="inline-flex items-center">
                <span className="mr-3.5 inline-flex items-center gap-2" aria-hidden="true">
                    {SPECTRUM.map((hue) => (
                        <i key={hue} className="block h-2.5 w-2.5 rounded-full" style={{ background: `hsl(var(${hue}))` }} />
                    ))}
                </span>
                © {new Date().getFullYear()} {profile.name}
            </span>
            <span>Built with React and Vite. Hosted on GitHub Pages.</span>
        </div>
    </footer>
);

export default Footer;
