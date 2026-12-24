import Image from 'next/image';

import Awards from '@/components/danico/Awards';
import { heroPhoto, venue } from '@/lib/danico/content';

const Hero = () => (
    <section className='dn-hero' aria-label={`${venue.name}, ${venue.tagline.join(' ')}`}>
        {/* no parallax here: the drift behind the fixed logo strip read as the
            logos themselves moving. The hero now scrolls as one piece. */}
        <div className='dn-hero-photo'>
            <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fill
                priority
                sizes='100vw'
                quality={78}
                style={{ objectFit: 'cover', objectPosition: '34% 50%' }}
            />
        </div>

        <div className='dn-shell dn-hero-inner'>
            <img
                className='dn-hero-sig'
                src='/venues/danico/danico-signature-white.svg'
                alt={venue.name}
                width={1413}
                height={844}
            />

            <p className='dn-hero-place'>
                {venue.tagline.join(' ')} <span aria-hidden='true'>·</span> {venue.street}
            </p>

            <div className='dn-hero-lines'>
                <p>{venue.kitchen}</p>
                <p>{venue.service}</p>
            </div>

            <a className='dn-btn dn-btn-hero' href='#reserve'>
                Book a table
            </a>
        </div>

        {/* no .dn-shell: the loop runs the full width of the screen */}
        <div className='dn-strip'>
            <Awards />
        </div>
    </section>
);

export default Hero;
