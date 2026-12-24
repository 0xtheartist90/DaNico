'use client';

import { useCallback, useEffect } from 'react';

import { useLenis } from 'lenis/react';

import type { Shot } from '@/lib/danico/content';

type Props = {
    shots: Shot[];
    /** null closes it */
    index: number | null;
    onChange: (index: number | null) => void;
};

/**
 * Full-size viewer, shared by the gallery grid and the marquee.
 *
 * Lenis drives scrollTop itself, so the page has to be stopped rather than
 * merely overflow-hidden while this is open.
 */
const Lightbox = ({ shots, index, onChange }: Props) => {
    const open = index !== null;
    const lenis = useLenis();

    const close = useCallback(() => onChange(null), [onChange]);
    const step = useCallback(
        (delta: number) => {
            if (index === null) return;
            onChange((index + delta + shots.length) % shots.length);
        },
        [index, shots.length, onChange]
    );

    useEffect(() => {
        if (!open) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowRight') step(1);
            if (e.key === 'ArrowLeft') step(-1);
        };

        window.addEventListener('keydown', onKey);
        document.documentElement.classList.add('dn-locked');
        lenis?.stop();

        return () => {
            window.removeEventListener('keydown', onKey);
            document.documentElement.classList.remove('dn-locked');
            lenis?.start();
        };
    }, [open, close, step, lenis]);

    if (index === null) return null;
    const shot = shots[index];
    if (!shot) return null;

    return (
        <div className='dn-lightbox' role='dialog' aria-modal='true' aria-label='Photo' onClick={close}>
            <figure onClick={(e) => e.stopPropagation()} style={{ margin: 0 }}>
                <img src={shot.src} alt={shot.alt} />
                <figcaption>{shot.alt}</figcaption>
            </figure>

            <button type='button' className='dn-lb-close' onClick={close} aria-label='Close'>
                <svg viewBox='0 0 24 24' width='22' height='22' aria-hidden='true'>
                    <path d='M5 5l14 14M19 5L5 19' fill='none' stroke='currentColor' strokeWidth='1.3' />
                </svg>
            </button>

            <button
                type='button'
                className='dn-lb-btn dn-lb-prev'
                aria-label='Previous photo'
                onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                }}>
                <svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true'>
                    <path d='M15 4L7 12l8 8' fill='none' stroke='currentColor' strokeWidth='1.3' />
                </svg>
            </button>

            <button
                type='button'
                className='dn-lb-btn dn-lb-next'
                aria-label='Next photo'
                onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                }}>
                <svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true'>
                    <path d='M9 4l8 8-8 8' fill='none' stroke='currentColor' strokeWidth='1.3' />
                </svg>
            </button>
        </div>
    );
};

export default Lightbox;
