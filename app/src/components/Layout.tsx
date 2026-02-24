import React from 'react';
import { ConfigPanel } from './ConfigPanel';
import { TEXT } from '../constants/text.constants';

interface LayoutProps {
    children: React.ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="min-h-screen bg-[#f5f5f7]">
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
                    <ConfigPanel />
                    <div className="hidden md:block text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">
                        {TEXT.PROJECT_NAME}
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 py-8">
                {children}
            </main>

            <footer className="mt-auto py-8 border-t border-gray-100 text-center text-gray-300 text-[10px] font-bold uppercase tracking-widest leading-none">
                {TEXT.FOOTER_CREDITS}
            </footer>
        </div>
    );
};