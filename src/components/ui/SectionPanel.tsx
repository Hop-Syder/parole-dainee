import React from 'react';

interface SectionPanelProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export default function SectionPanel({ children, className = '', id }: SectionPanelProps) {
    return (
        <section
            id={id}
            className={`bg-noise w-full py-24 px-6 my-16 rounded-[32px] md:rounded-[48px] overflow-hidden border border-white/5 relative z-10 ${className}`}
        >
            {/* Optional inner container if needed, but we keep it flexible */}
            <div className="container mx-auto">
                {children}
            </div>
        </section>
    );
}
