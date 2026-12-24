'use client';

import { useEffect, useRef, useState } from 'react';

const RID = '1258894';

const LOADER =
    'https://www.opentable.ca/widget/reservation/loader' +
    `?rid=${RID}&type=standard&theme=wide&color=1&dark=false&iframe=false` +
    '&domain=ca&lang=en-CA&newtab=false&ot_source=Restaurant%20website&cfe=true';

const FALLBACK = `https://www.opentable.ca/restref/client/?rid=${RID}&lang=en-CA&ot_source=Restaurant%20website`;

/**
 * Mounts the OpenTable reservation widget. The loader injects its own markup
 * where the script sits, so it is appended into a container we control and
 * styled from embeds.css. If it never paints (blocked, offline), we fall back
 * to a plain link so the page always offers a way to book.
 */
const OpenTableWidget = () => {
    const host = useRef<HTMLDivElement>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const node = host.current;
        if (!node) return;

        const script = document.createElement('script');
        script.src = LOADER;
        script.async = true;
        script.addEventListener('error', () => setFailed(true));
        node.appendChild(script);

        // if nothing has rendered after a few seconds, show the fallback
        const timer = window.setTimeout(() => {
            if (!node.querySelector('.ot-dtp-picker')) setFailed(true);
        }, 6000);

        return () => {
            window.clearTimeout(timer);
            node.replaceChildren();
        };
    }, []);

    return (
        <div className='dn-booking' id='bb-booking'>
            <div ref={host} />
            {failed ? (
                <p className='dn-reserve-alt' style={{ marginTop: 4 }}>
                    <a className='dn-btn dn-btn-solid' href={FALLBACK} target='_blank' rel='noopener noreferrer'>
                        Book on OpenTable
                    </a>
                </p>
            ) : null}
            <noscript>
                <a className='dn-btn dn-btn-solid' href={FALLBACK} target='_blank' rel='noopener noreferrer'>
                    Book on OpenTable
                </a>
            </noscript>
        </div>
    );
};

export default OpenTableWidget;
