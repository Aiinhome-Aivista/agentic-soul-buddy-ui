import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center text-white">
            <Helmet>
                <title>Page Not Found | Souljunction</title>
                <meta name="robots" content="noindex, follow" />
            </Helmet>

            <div className="max-w-lg w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3">404 Error</p>
                <h1 className="text-3xl md:text-4xl font-light text-white mb-4">
                    This quiet corner could not be found
                </h1>
                <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed mb-8">
                    The page you are looking for may have moved or no longer exists. Explore our main spaces below.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition cursor-pointer"
                    >
                        Go Home
                    </button>
                    <button
                        onClick={() => navigate('/blog/all')}
                        className="px-6 py-2.5 rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition cursor-pointer"
                    >
                        Read Blogs
                    </button>
                    <button
                        onClick={() => navigate('/pricing')}
                        className="px-6 py-2.5 rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition cursor-pointer"
                    >
                        Pricing
                    </button>
                    <button
                        onClick={() => navigate('/contact')}
                        className="px-6 py-2.5 rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition cursor-pointer"
                    >
                        Contact
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
