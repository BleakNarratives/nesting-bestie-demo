import React from 'react';
import { UserIcon } from './icons/UserIcon';
import { ThumbsUpIcon } from './icons/ThumbsUpIcon';

const CommunityForum: React.FC = () => {
    return (
        <section className="mt-12 pt-8 border-t border-dashed">
            <div className="text-center mb-8">
                <UserIcon className="h-12 w-12 text-brand-accent-dark mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-brand-text-dark">Community Corner</h3>
                <p className="mt-2 text-brand-text max-w-2xl mx-auto">Connect with others and share helpful tips. (Feature in development)</p>
            </div>
            <div className="bg-white/70 p-6 rounded-lg border border-slate-200 opacity-60">
                <p className="text-center text-slate-500">This community forum is coming soon! A place to ask questions, share your experiences, and support fellow Kansans.</p>
                <div className="mt-4 flex justify-center">
                    <ThumbsUpIcon className="h-8 w-8 text-brand-primary" />
                </div>
            </div>
        </section>
    );
};

export default CommunityForum;
