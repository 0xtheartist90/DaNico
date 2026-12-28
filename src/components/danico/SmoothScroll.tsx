'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import type { LenisRef } from 'lenis/react';
import { ReactLenis } from 'lenis/react';

/**
 * Lenis inertial scrolling for the whole page.
 *
 * Lenis drives real scrollTop, so native scroll listeners (the header, the
 * pinned gallery, the parallax) stay in sync with it. In-page anchors are
 * handed to lenis.scrollTo so jumps glide instead of snapping, and the whole
 * thing is disabled for anyone who asked for reduced motion. Jumps are offset
 * by the fixed header's height so the target never lands underneath it.
 */
const SmoothScroll = ({ children }: { children: ReactNode }) => {
    const lenis = useRef<LenisRef>(null);
    const [quiet, setQuiet] = useState(false);

    // honour the OS setting, and keep honouring it if it changes
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setQuiet(mq.matches);
        sync();
        mq.addEventListener('change', sync);

        return () => mq.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;

            const anchor = (e.target as HTMLElement)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
            if (!anchor) return;

            const id = anchor.getAttribute('href');
            if (!id || id === '#') return;

            const target = document.querySelector(id);
            if (!target) return;

            e.preventDefault();

            // The header is fixed, so land the section below it rather than
            // under it. scroll-margin-top cannot help here — lenis performs the
            // jump itself and never consults it. Read the live token so the
            // mobile and desktop header heights both come out right.
            const headerH =
                parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dn-header-h')) || 0;

            lenis.current?.lenis?.scrollTo(target as HTMLElement, {
                offset: -headerH,
                duration: quiet ? 0 : 1.4
            });
            history.replaceState(null, '', id);
        };

        document.addEventListener('click', onClick);

        return () => document.removeEventListener('click', onClick);
    }, [quiet]);

    return (
        <ReactLenis
            root
            ref={lenis}
            options={{
                lerp: quiet ? 1 : 0.085,
                wheelMultiplier: 1,
                touchMultiplier: 1.6,
                // reduced motion gets plain, native-feeling scrolling
                smoothWheel: !quiet,
                autoRaf: true
            }}>
            {children}
        </ReactLenis>
    );
};

export default SmoothScroll;
