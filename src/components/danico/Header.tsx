'use client';

import { useEffect, useState } from 'react';

import { useLenis } from 'lenis/react';

import { nav, venue } from '@/lib/danico/content';

const Header = () => {
    const [solid, setSolid] = useState(false);
    const [open, setOpen] = useState(false);
    const lenis = useLenis();

    useEffect(() => {
        const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.72);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle('dn-locked', open);
        if (open) lenis?.stop();
        else lenis?.start();

        return () => {
            document.documentElement.classList.remove('dn-locked');
            lenis?.start();
        };
    }, [open, lenis]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);

        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return (
        <>
            <header className='dn-header' data-solid={solid}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <button
                        type='button'
                        className='dn-burger'
                        aria-label='Open the menu'
                        aria-expanded={open}
                        onClick={() => setOpen(true)}>
                        <svg viewBox='0 0 24 24' width='22' height='22' aria-hidden='true'>
                            <path
                                d='M3 7h18M3 12h18M3 17h18'
                                fill='none'
                                stroke='currentColor'
                                strokeWidth='1.3'
                            />
                        </svg>
                    </button>
                    <nav className='dn-nav' aria-label='Sections'>
                        {nav.map((item) => (
                            <a key={item.href} href={item.href}>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <a href='#top' className='dn-mark' aria-label={`${venue.name}, top of the page`}>
                    <img src='/venues/danico/danico-signature-white.svg' alt='' width={1413} height={844} />
                </a>

                <div className='dn-header-right'>
                    <a className='dn-reserve-link' href='#reserve'>
                        Reservations
                    </a>
                </div>
            </header>

            {open ? (
                <div className='dn-sheet' role='dialog' aria-modal='true' aria-label='Menu'>
                    <div className='dn-sheet-top'>
                        <span className='dn-eyebrow'>{venue.name}</span>
                        <button
                            type='button'
                            onClick={() => setOpen(false)}
                            aria-label='Close the menu'
                            style={{
                                border: 0,
                                background: 'none',
                                cursor: 'pointer',
                                minHeight: 44,
                                minWidth: 44
                            }}>
                            <svg viewBox='0 0 24 24' width='22' height='22' aria-hidden='true'>
                                <path d='M5 5l14 14M19 5L5 19' fill='none' stroke='#000' strokeWidth='1.3' />
                            </svg>
                        </button>
                    </div>

                    <nav aria-label='Sections'>
                        <a href='#reserve' onClick={() => setOpen(false)}>
                            Book a table
                        </a>
                        {nav.map((item) => (
                            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className='dn-sheet-foot'>
                        <p className='dn-body' style={{ fontSize: 15 }}>
                            {venue.street}
                            <br />
                            <a className='dn-inline' href={venue.phone.href}>
                                {venue.phone.label}
                            </a>
                        </p>
                    </div>
                </div>
            ) : null}
        </>
    );
};

export default Header;
