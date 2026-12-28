import Image from 'next/image';

import Dock from '@/components/danico/Dock';
import EnquiryForm from '@/components/danico/EnquiryForm';
import FullBleed from '@/components/danico/FullBleed';
import Gallery from '@/components/danico/Gallery';
import Header from '@/components/danico/Header';
import Hero from '@/components/danico/Hero';
import Marquee from '@/components/danico/Marquee';
import MenuSection from '@/components/danico/MenuSection';
import Motion from '@/components/danico/Motion';
import OpenTableWidget from '@/components/danico/OpenTableWidget';
import {
    awards,
    chefs,
    closing,
    eventPhotos,
    marqueeKitchen,
    menuPhoto,
    privateEvents,
    roomPhoto,
    story,
    venue,
    visitPhoto
} from '@/lib/danico/content';

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: venue.name,
    url: 'https://book.danicotoronto.com/',
    telephone: '+1-647-800-1435',
    servesCuisine: ['Italian'],
    acceptsReservations: true,
    hasMap: venue.mapUrl,
    address: {
        '@type': 'PostalAddress',
        streetAddress: '440 College St',
        addressLocality: 'Toronto',
        addressRegion: 'ON',
        addressCountry: 'CA',
        postalCode: venue.postal
    },
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '17:00',
            closes: '22:00'
        }
    ]
};

const Page = () => (
    <>
        <a className='dn-sr' href='#reserve'>
            Skip to the reservation
        </a>

        <Header />
        <span id='top' />

        <main>
            <Hero />

            {/* ------------------------------------------------------ reserve */}
            <section id='reserve' className='dn-reserve' aria-labelledby='dn-reserve-h'>
                <div className='dn-shell dn-reserve-inner'>
                    <div className='dn-reserve-head' data-reveal>
                        <p className='dn-eyebrow'>{venue.service}</p>
                        <h2 id='dn-reserve-h' className='dn-title'>
                            Book a table
                        </h2>
                    </div>

                    <OpenTableWidget />

                    <p className='dn-reserve-alt'>
                        Or call{' '}
                        <a className='dn-inline' href={venue.phone.href}>
                            {venue.phone.label}
                        </a>
                    </p>
                </div>
            </section>

            {/* a plate at full width, before the menu is read */}
            <FullBleed src={menuPhoto.src} alt={menuPhoto.alt} focus='42% 50%' parallax={12} scrim>
                <p className='dn-eyebrow'>The kitchen</p>
                <p className='dn-bleed-quote'>Contemporary Italian, with subtle Asian influences.</p>
            </FullBleed>

            {/* --------------------------------------------------------- menu */}
            <MenuSection />

            {/* plates on an endless run, straight under the menu */}
            <Marquee />

            {/* ------------------------------------------------------ gallery */}
            <Gallery />

            {/* -------------------------------------------------------- story */}
            <section id='story' className='dn-section' aria-labelledby='dn-story-h'>
                {/* the room at the full width of the screen, with the story
                    read over it on a scrim — only the chefs sit on white */}
                <div className='dn-story-photo'>
                    {/* the inner layer is over-scanned, exactly as .dn-bleed-photo
                        is: fill puts inset:0 on the <img> inline, so the drift has
                        to be absorbed by a wrapper rather than by the image. */}
                    <div className='dn-story-photo-layer' data-parallax='8'>
                        <Image
                            src={story.photo.src}
                            alt={story.photo.alt}
                            fill
                            sizes='100vw'
                            quality={80}
                            style={{ objectFit: 'cover', objectPosition: '50% 46%' }}
                        />
                    </div>

                    <div className='dn-shell dn-story-over' data-reveal>
                        <div className='dn-story-lead'>
                            <p className='dn-eyebrow'>440 College Street</p>
                            <h2 id='dn-story-h' className='dn-display'>
                                {story.heading[0]}
                                <br />
                                {story.heading[1]}
                            </h2>
                            <p className='dn-lede'>{story.body}</p>
                        </div>

                        <div className='dn-story-cols'>
                            <ul className='dn-proof'>
                                {awards.map((award) => (
                                    <li key={award.sentence}>
                                        <p className='dn-body'>{award.sentence}</p>
                                        {award.href ? (
                                            <a
                                                className='dn-link'
                                                href={award.href}
                                                target='_blank'
                                                rel='noopener noreferrer'>
                                                {award.linkLabel}
                                                <span className='dn-sr'> (opens in a new tab)</span>
                                            </a>
                                        ) : null}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className='dn-shell'>
                    <ul className='dn-chefs' aria-label='Our chefs'>
                        {chefs.map((chef) => (
                            <li key={chef.name} className='dn-chef' data-reveal>
                                <figure data-parallax='6'>
                                    <Image
                                        src={chef.src}
                                        alt={chef.alt}
                                        width={1000}
                                        height={1333}
                                        sizes='(min-width: 620px) 360px, 100vw'
                                        quality={80}
                                        style={{ objectFit: 'cover', objectPosition: chef.focus }}
                                    />
                                </figure>
                                <div className='dn-chef-copy'>
                                    <p className='dn-chef-name'>{chef.name}</p>
                                    <p className='dn-chef-role'>{chef.line}</p>
                                    {'note' in chef && chef.note ? <p className='dn-chef-note'>{chef.note}</p> : null}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* the other half of the plates */}
                <Marquee shots={marqueeKitchen} label='In the kitchen' />
            </section>

            {/* the room, full height, as the turn into private events */}
            <FullBleed src={roomPhoto.src} alt={roomPhoto.alt} height='full' focus='40% 52%' parallax={14} scrim>
                <p className='dn-eyebrow'>The dining room</p>
                <p className='dn-bleed-quote'>Soaring ceilings, bold artwork, wine in the old vault.</p>
            </FullBleed>

            {/* ----------------------------------------------- private events */}
            <section
                id='private-events'
                className='dn-section dn-textured'
                style={{ background: 'var(--dn-paper-2)' }}
                aria-labelledby='dn-pe-h'>
                <div className='dn-shell'>
                    <div className='dn-split' style={{ alignItems: 'start' }}>
                        <div className='dn-copy' data-reveal>
                            <p className='dn-stat'>
                                <b>{privateEvents.seated}</b>
                                <span>{privateEvents.seatedLabel}</span>
                            </p>
                            <h2 id='dn-pe-h' className='dn-title' style={{ marginTop: 10 }}>
                                {privateEvents.heading}
                            </h2>
                            <p className='dn-lede'>{privateEvents.standing}</p>
                            <p className='dn-body' style={{ fontSize: 16 }}>
                                {privateEvents.team.join(' ')}
                            </p>

                            {/* one rhythm of equal frames running to the screen
                                edge, so the column carries down beside the long
                                form instead of a mixed grid of odd sizes */}
                            <ul className='dn-event-column'>
                                {[privateEvents.photo, ...eventPhotos].map((shot) => (
                                    <li
                                        key={shot.src}
                                        className='dn-figure'
                                        data-ratio='event'
                                        data-bleed='left'
                                        data-parallax='6'
                                        data-reveal>
                                        <Image
                                            src={shot.src}
                                            alt={shot.alt}
                                            width={1600}
                                            height={1067}
                                            sizes='(min-width: 900px) 55vw, 100vw'
                                            quality={80}
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </li>
                                ))}
                            </ul>

                            <p className='dn-body' style={{ fontSize: 16 }}>
                                Or call our events team at{' '}
                                <a className='dn-inline' href={venue.eventsPhone.href}>
                                    {venue.eventsPhone.label}
                                </a>
                            </p>
                            <p className='dn-body' style={{ fontSize: 15 }}>
                                <a className='dn-inline' href='#reserve'>
                                    Dinner for a smaller group? Book a table
                                </a>
                            </p>
                        </div>

                        <div
                            data-reveal
                            style={{
                                background: 'var(--dn-paper)',
                                padding: 'clamp(22px, 3vw, 44px)',
                                borderTop: '2px solid var(--dn-ink)'
                            }}>
                            <p className='dn-eyebrow' style={{ marginBottom: 18 }}>
                                Enquire
                            </p>
                            <EnquiryForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* -------------------------------------------------------- visit */}
            <section id='visit' className='dn-section' aria-labelledby='dn-visit-h'>
                <div className='dn-shell'>
                    <div className='dn-split'>
                        <div className='dn-copy' data-reveal>
                            <p className='dn-eyebrow'>Palmerston-Little Italy</p>
                            <h2 id='dn-visit-h' className='dn-display' style={{ fontSize: 'clamp(34px,4.6vw,66px)' }}>
                                Find us
                            </h2>

                            <div className='dn-visit-grid' style={{ gridTemplateColumns: '1fr' }}>
                                <dl className='dn-detail' style={{ margin: 0 }}>
                                    <dt>Address</dt>
                                    <dd>{venue.addressFull}</dd>
                                </dl>
                                <dl className='dn-detail' style={{ margin: 0 }}>
                                    <dt>Hours</dt>
                                    <dd>
                                        <ul>
                                            {venue.hours.map((line) => (
                                                <li key={line}>{line}</li>
                                            ))}
                                        </ul>
                                        <p style={{ margin: '10px 0 0', color: 'var(--dn-muted)' }}>
                                            {venue.dressCode}
                                        </p>
                                    </dd>
                                </dl>
                                <dl className='dn-detail' style={{ margin: 0 }}>
                                    <dt>Call</dt>
                                    <dd>
                                        Reservations{' '}
                                        <a className='dn-inline' href={venue.phone.href}>
                                            {venue.phone.label}
                                        </a>
                                        <br />
                                        Private events{' '}
                                        <a className='dn-inline' href={venue.eventsPhone.href}>
                                            {venue.eventsPhone.label}
                                        </a>
                                    </dd>
                                </dl>
                            </div>

                            <a
                                className='dn-btn dn-btn-ghost'
                                href={venue.mapUrl}
                                target='_blank'
                                rel='noopener noreferrer'>
                                Get directions
                                <span className='dn-sr'> (opens Google Maps in a new tab)</span>
                            </a>
                        </div>

                        <div
                            className='dn-figure'
                            data-ratio='portrait'
                            data-bleed='right'
                            data-parallax='8'
                            data-reveal>
                            <Image
                                src={visitPhoto.src}
                                alt={visitPhoto.alt}
                                width={1400}
                                height={1750}
                                sizes='(min-width: 900px) 55vw, 100vw'
                                quality={80}
                                style={{ objectFit: 'cover', objectPosition: '50% 45%' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------ closing */}
            <section className='dn-closing' aria-label='Book a table'>
                <div className='dn-closing-photo' data-parallax='10'>
                    <Image
                        src={closing.photo.src}
                        alt={closing.photo.alt}
                        fill
                        sizes='100vw'
                        quality={80}
                        style={{ objectFit: 'cover', objectPosition: '62% 50%' }}
                    />
                </div>
                <div className='dn-closing-inner'>
                    <img
                        className='dn-closing-sig'
                        src='/venues/danico/danico-signature-white.svg'
                        alt=''
                        width={1413}
                        height={844}
                    />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
                        <a
                            className='dn-btn dn-btn-solid'
                            href='#reserve'
                            style={{ background: '#fff', color: '#000' }}>
                            Book a table
                        </a>
                        <a className='dn-btn dn-btn-light' href={venue.phone.href}>
                            {venue.phone.label}
                        </a>
                    </div>
                </div>
            </section>
        </main>

        <footer className='dn-footer'>
            <div className='dn-shell dn-footer-inner'>
                <p className='dn-footer-note'>
                    {venue.name}, {venue.group}.
                </p>
                <div className='dn-footer-links'>
                    <a href={venue.phone.href}>{venue.phone.label}</a>
                    <a
                        href={venue.instagram}
                        target='_blank'
                        rel='noopener noreferrer'
                        aria-label='DaNico on Instagram'>
                        Instagram
                    </a>
                    <a href='/privacy'>Privacy</a>
                </div>
            </div>
        </footer>

        <Dock />
        <Motion />

        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
);

export default Page;
