import React from 'react';

export const ChurchIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.75h16.5v4.5H3.75v-4.5zM3.75 16.5h16.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5L7.5 9h9L12 4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18" />
    </svg>
);
