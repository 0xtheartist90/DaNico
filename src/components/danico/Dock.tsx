'use client';

import { useEffect, useState } from 'react';

import { venue } from '@/lib/danico/content';

/** Phone-only book/call bar. Appears once the hero is behind you. */
const Dock = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className='dn-dock' data-show={show} aria-label='Book or call'>
            <a className='dn-dock-book' href='#reserve'>
                Book a table
            </a>
            <a className='dn-dock-call' href={venue.phone.href} aria-label={`Call ${venue.phone.label}`}>
                <svg width='18' height='18' viewBox='0 0 20 20' aria-hidden='true'>
                    <path
                        d='M6.5 2.75h-3v3c0 6 4.75 10.75 10.75 10.75h3v-3l-3.5-1.25-1.5 1.75c-2.25-1-4-2.75-5-5l1.75-1.5z'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='1.4'
                    />
                </svg>
                Call
            </a>
        </nav>
    );
};

export default Dock;
