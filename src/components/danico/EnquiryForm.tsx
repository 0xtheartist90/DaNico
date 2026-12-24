'use client';

import { useEffect, useRef, useState } from 'react';

import { privateEvents, venue } from '@/lib/danico/content';

const TS_SCRIPT =
    'https://api.tripleseat.com/v1/leads/ts_script.js' +
    '?lead_form_id=44835&public_key=71c5c91bce285dc64a92f7e8a8fb4c225df2611c';

/**
 * Tripleseat lead form. The vendor script finds its own <script> tag and calls
 * insertAdjacentHTML('afterend', …), so it must be appended *inside* the mount
 * node — appending to <body> drops the form at the end of the page. It builds
 * its own #tripleseat_embed_form wrapper, so we must not render one ourselves.
 * embeds.css restyles the resulting markup.
 *
 * The script is only fetched once the panel nears the viewport, so the page
 * does not pay for reCAPTCHA on first paint.
 */
const EnquiryForm = () => {
    const panel = useRef<HTMLDivElement>(null);
    const mount = useRef<HTMLDivElement>(null);
    const loaded = useRef(false);
    const [state, setState] = useState<'idle' | 'sending'>('idle');
    const [armed, setArmed] = useState(false);

    useEffect(() => {
        const node = panel.current;
        if (!node || typeof IntersectionObserver === 'undefined') {
            setArmed(true);

            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setArmed(true);
                    io.disconnect();
                }
            },
            { rootMargin: '600px' }
        );
        io.observe(node);

        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!armed || loaded.current) return;
        const node = mount.current;
        if (!node) return;
        loaded.current = true;

        const recaptcha = document.createElement('script');
        recaptcha.src = 'https://www.google.com/recaptcha/api.js';
        recaptcha.async = true;
        recaptcha.defer = true;
        document.body.appendChild(recaptcha);

        // must live inside the mount: the vendor injects "afterend" of itself
        const ts = document.createElement('script');
        ts.src = TS_SCRIPT;
        ts.async = true;
        node.appendChild(ts);
    }, [armed]);

    // reflect submit presses so the progress bar in embeds.css can run
    useEffect(() => {
        const node = panel.current;
        if (!node) return;
        const onClick = (e: Event) => {
            if ((e.target as HTMLElement)?.closest('#lead_submit')) setState('sending');
        };
        node.addEventListener('click', onClick);

        return () => node.removeEventListener('click', onClick);
    }, []);

    return (
        <div id='enquire' ref={panel} className='dn-ts' data-state={state} data-clarity-mask='True'>
            <div className='dn-ts-stage'>
                <div className='dn-ts-intro'>
                    <p>
                        {privateEvents.notice}{' '}
                        <a className='dn-inline' href='/privacy#enquiries'>
                            How we handle your details
                        </a>
                    </p>
                    <p>{privateEvents.newsletter}</p>
                    <p className='dn-ts-hint'>{privateEvents.hint}</p>
                </div>

                {/* the vendor script and the form it injects both live here */}
                <div ref={mount} className='dn-ts-mount' />

                <p className='dn-ts-status' role='status' aria-live='polite'>
                    {armed ? '' : 'Loading the enquiry form…'}
                </p>

                <noscript>
                    <p className='dn-body' style={{ fontSize: 15 }}>
                        The enquiry form needs JavaScript. Please call our events team at{' '}
                        <a className='dn-inline' href={venue.eventsPhone.href}>
                            {venue.eventsPhone.label}
                        </a>
                        .
                    </p>
                </noscript>
            </div>
        </div>
    );
};

export default EnquiryForm;
