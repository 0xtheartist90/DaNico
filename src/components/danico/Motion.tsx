'use client';

import { useEffect } from 'react';

/**
 * Two page-wide motion behaviours, driven by one rAF-coalesced scroll handler.
 *
 *  [data-reveal]            fades + rises into place once, on first intersect.
 *  [data-parallax="12"]     drifts its <img> by that % of its own height as the
 *                           element crosses the viewport. The image is scaled
 *                           up in CSS so the drift never exposes an edge.
 *
 * Both are off under prefers-reduced-motion, and everything stays visible if
 * JavaScript never runs.
 */
const Motion = () => {
    useEffect(() => {
        const teardown: Array<() => void> = [];
        const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ---------------------------------------------------------- reveal */
        const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

        if (revealNodes.length) {
            if (quiet || typeof IntersectionObserver === 'undefined') {
                revealNodes.forEach((node) => (node.dataset.reveal = 'in'));
            } else {
                const io = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            if (!entry.isIntersecting) return;
                            (entry.target as HTMLElement).dataset.reveal = 'in';
                            io.unobserve(entry.target);
                        });
                    },
                    { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
                );
                revealNodes.forEach((node) => io.observe(node));
                teardown.push(() => io.disconnect());

                /* Safety net. [data-reveal] starts at opacity 0, so if the
                   observer never delivers — a background tab freezes both rAF
                   and IntersectionObserver — the page would sit there blank.
                   If nothing has been revealed shortly after mount, show
                   everything and drop the effect rather than risk that. */
                const net = window.setTimeout(() => {
                    const anyShown = revealNodes.some((node) => node.dataset.reveal === 'in');
                    if (anyShown) return;
                    io.disconnect();
                    revealNodes.forEach((node) => (node.dataset.reveal = 'in'));
                }, 2500);
                teardown.push(() => window.clearTimeout(net));
            }
        }

        /* -------------------------------------------------------- parallax */
        const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

        if (!quiet && layers.length) {
            let frame = 0;

            const update = () => {
                frame = 0;
                const vh = window.innerHeight;

                layers.forEach((layer) => {
                    const rect = layer.getBoundingClientRect();
                    if (rect.bottom < -240 || rect.top > vh + 240) return;

                    const img = layer.querySelector('img');
                    if (!img) return;

                    const amount = Number(layer.dataset.parallax) || 10;
                    // -1 while the layer is below the fold, +1 once it is above
                    const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
                    img.style.transform = `translate3d(0, ${(progress * amount).toFixed(2)}%, 0)`;
                });
            };

            const onScroll = () => {
                if (!frame) frame = requestAnimationFrame(update);
            };

            update();
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onScroll);

            teardown.push(() => {
                if (frame) cancelAnimationFrame(frame);
                window.removeEventListener('scroll', onScroll);
                window.removeEventListener('resize', onScroll);
            });
        }

        return () => teardown.forEach((fn) => fn());
    }, []);

    return (
        <noscript>
            <style>{'[data-reveal]{opacity:1 !important;translate:none !important}'}</style>
        </noscript>
    );
};

export default Motion;
