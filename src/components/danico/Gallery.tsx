'use client';

import { useMemo, useState } from 'react';

import Image from 'next/image';

import Lightbox from '@/components/danico/Lightbox';
import { type Shot, gallery } from '@/lib/danico/content';

/**
 * Editorial layout over a 12-column grid. Every row sums to 12, so the grid
 * never leaves a hole, and portrait photographs are steered into the narrow
 * slots so nothing is cropped against its own orientation.
 */
/* Every row sums to 12. The closing row is 4 + 8 rather than 6 + 6 on purpose:
   there are four portraits for three narrow slots, so one portrait always spills
   into the last row, and a 4-span portrait (3/4) and an 8-span landscape (2/1)
   resolve to the same height — 6 + 6 left the grid ending 355px ragged. */
const SLOTS = [6, 6, 4, 4, 4, 6, 6, 4, 8];

type Placed = Shot & { span: number; ratio: string };

const ratioFor = (span: number, tall: boolean) => {
    // span 8 stretches to its row instead; the value is only a mobile fallback
    if (span === 8) return tall ? '4 / 5' : '3 / 2';
    if (span === 6) return tall ? '4 / 5' : '3 / 2';

    return tall ? '3 / 4' : '4 / 3';
};

const place = (shots: Shot[]): Placed[] => {
    const wide = shots.filter((s) => !s.tall);
    const tall = shots.filter((s) => s.tall);

    return SLOTS.map((span) => {
        // narrow slots prefer portraits; wide slots prefer landscapes
        const pool = span === 4 ? [tall, wide] : [wide, tall];

        const shot = pool[0].shift() ?? pool[1].shift();

        return shot ? { ...shot, span, ratio: ratioFor(span, Boolean(shot.tall)) } : null;
    }).filter(Boolean) as Placed[];
};

const Gallery = () => {
    const items = useMemo(() => place([...gallery]), []);
    const [index, setIndex] = useState<number | null>(null);

    return (
        <section id='gallery' className='dn-gallery dn-section' aria-labelledby='dn-gallery-h'>
            <div className='dn-shell'>
                <div className='dn-gallery-head'>
                    <p className='dn-eyebrow'>The rooms</p>
                    <h2 id='dn-gallery-h' className='dn-title'>
                        Inside DaNico
                    </h2>
                </div>

                <ul className='dn-grid'>
                    {items.map((item, i) => (
                        <li
                            key={item.src}
                            className='dn-cell'
                            data-span={item.span}
                            style={{ '--ratio': item.ratio } as React.CSSProperties}
                            data-reveal>
                            <div className='dn-cell-photo' data-parallax='4'>
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    fill
                                    sizes={
                                        item.span === 8
                                            ? '(min-width: 760px) 64vw, 100vw'
                                            : item.span === 6
                                              ? '(min-width: 760px) 48vw, 100vw'
                                              : '(min-width: 760px) 32vw, 100vw'
                                    }
                                    quality={78}
                                    style={{ objectFit: 'cover', objectPosition: item.focus ?? '50% 50%' }}
                                />
                            </div>
                            <button
                                type='button'
                                aria-haspopup='dialog'
                                aria-label={`${item.alt}, view larger`}
                                onClick={() => setIndex(i)}
                            />
                        </li>
                    ))}
                </ul>
            </div>

            <Lightbox shots={items} index={index} onChange={setIndex} />
        </section>
    );
};

export default Gallery;
