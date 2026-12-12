import React from 'react';

import techIcons from '../data/techIcons';
import { cn } from '@/lib/utils';

// A tool as a pill: its logo on a small light plate (readable in both themes), then its name
const TechChip = ({ name, as: Tag = 'span' }) => {
    const icon = techIcons[name];

    return (
        <Tag className={cn('tech-chip', !icon && 'is-bare')}>
            {icon && (
                <span className="tech-plate" aria-hidden="true">
                    {icon.src ? <img src={icon.src} alt="" /> : <icon.Icon style={{ color: icon.color }} />}
                </span>
            )}
            {name}
        </Tag>
    );
};

export default TechChip;
