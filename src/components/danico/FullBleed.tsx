import type { ReactNode } from 'react';

import Image from 'next/image';

type Props = {
    src: string;
    alt: string;
    /** viewport height the band occupies */
    height?: 'tall' | 'full';
    /** object-position for the crop */
    focus?: string;
    /** how far the image drifts, as a % of its own height */
    parallax?: number;
    /** darkens the photo so overlaid type stays legible */
    scrim?: boolean;
    children?: ReactNode;
    priority?: boolean;
};

/**
 * A photograph at the full width of the viewport, used as a chapter break.
 * The image is intentionally over-sized and drifts on scroll, so it always
 * fills the frame and never shows an edge.
 */
const FullBleed = ({
    src,
    alt,
    height = 'tall',
    focus = '50% 50%',
    parallax = 10,
    scrim = false,
    children,
    priority = false
}: Props) => (
    <section className='dn-bleed' data-height={height} data-scrim={scrim} aria-label={children ? undefined : alt}>
        <div className='dn-bleed-photo' data-parallax={parallax}>
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes='100vw'
                quality={78}
                style={{ objectFit: 'cover', objectPosition: focus }}
            />
        </div>
        {children ? <div className='dn-shell dn-bleed-copy'>{children}</div> : null}
    </section>
);

export default FullBleed;
