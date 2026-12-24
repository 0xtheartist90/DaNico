import { accolades } from '@/lib/danico/content';

/**
 * The logo wall under the hero, in the order DaNico shows it, running as a
 * slow loop.
 *
 * Three copies rather than the two the plate marquee uses: one row of eight
 * logos is only ~2000px wide, so on a very wide screen a two-copy track would
 * run out before the window did and show a gap at the seam.
 *
 * The artwork is white-on-transparent PNG of wildly differing aspect ratios,
 * so these are plain <img> sized by height with width:auto — next/image would
 * want a fixed intrinsic ratio per file for no benefit at this size. They load
 * eagerly because most of the track starts outside the viewport, where lazy
 * loading never fires for transform-animated content.
 */
const COPIES = [0, 1, 2];

const Awards = () => (
    <div className='dn-accolades' role='group' aria-label='Awards and guides'>
        <div className='dn-accolade-track'>
            {COPIES.map((copy) => (
                <ul key={copy} className='dn-accolade-row' aria-hidden={copy > 0}>
                    {accolades.map((item) => (
                        <li key={item.file} className='dn-accolade'>
                            <img
                                className='dn-accolade-logo'
                                src={`/venues/danico/awards/${item.file}`}
                                alt={copy === 0 ? `${item.name} — ${item.detail}` : ''}
                                loading='eager'
                                decoding='async'
                            />
                        </li>
                    ))}
                </ul>
            ))}
        </div>
    </div>
);

export default Awards;
