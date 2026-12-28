'use client';

import { useState } from 'react';

import Image from 'next/image';

import Lightbox from '@/components/danico/Lightbox';
import { type Shot, marquee } from '@/lib/danico/content';

/**
 * An endless run of plates under the menu.
 *
 * The row is rendered three times inside one track; translating the track by
 * exactly one third lands the second copy where the first began, so the loop
 * is seamless with no JavaScript. Three copies rather than two because a short
 * strip — four or five plates — is narrower than a wide screen, and a two-copy
 * track would run out before the window did and show the seam. The duplicates
 * are aria-hidden and their buttons are taken out of the tab order, so screen
 * readers and keyboards meet each plate once.
 *
 * It does not pause on hover: the run is continuous by design, and clicking
 * a plate opens it full size instead.
 */
type Props = {
    /** defaults to the plates under the menu */
    shots?: readonly Shot[];
    label?: string;
};

const Marquee = ({ shots = marquee, label = 'From the kitchen' }: Props) => {
    const [index, setIndex] = useState<number | null>(null);

    return (
        <>
            <section className='dn-marquee' aria-label={label}>
                <div className='dn-marquee-track'>
                    {[0, 1, 2].map((copy) => (
                        <ul key={copy} className='dn-marquee-row' aria-hidden={copy > 0}>
                            {shots.map((shot, i) => (
                                <li key={shot.src}>
                                    <Image
                                        src={shot.src}
                                        alt={copy === 0 ? shot.alt : ''}
                                        fill
                                        /* The track is one long flex row moved by a
                                           transform, so most plates start far outside
                                           the viewport and lazy loading never fires for
                                           them — the furthest right simply rendered its
                                           alt text forever. They are small at this size,
                                           so load them all up front. */
                                        loading='eager'
                                        sizes='(min-width: 1530px) 520px, (min-width: 765px) 34vw, 260px'
                                        quality={78}
                                        style={{
                                            objectFit: 'cover',
                                            objectPosition: shot.focus ?? '50% 50%'
                                        }}
                                    />
                                    <button
                                        type='button'
                                        aria-haspopup='dialog'
                                        aria-label={`${shot.alt}, view larger`}
                                        tabIndex={copy > 0 ? -1 : undefined}
                                        onClick={() => setIndex(i)}
                                    />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </section>

            <Lightbox shots={[...shots]} index={index} onChange={setIndex} />
        </>
    );
};

export default Marquee;
