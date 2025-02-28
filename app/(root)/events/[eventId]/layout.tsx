import { AuthProvider } from '@/contexts/AuthContext';

// import { UserProvider } from '@/contexts/UserContext';
import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
    params: {
        eventId: string;
    };
}

export default function EventLayout({ children, params }: LayoutProps) {
    return (
        <section className="flex min-h-screen flex-col items-center">
            {/* You can add common elements for all event pages here */}
            <div className="container flex-1 px-4 py-8">
            {/* this is get the user event data specific the app that we are using */}
                {children}
                {/* </TeamProvider> */}
            </div>
        </section>
    );
}