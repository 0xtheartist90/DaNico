/**
 * All DaNico landing-page copy and data in one place.
 * Content is carried over verbatim from the existing booking page.
 *
 * PHOTO BUDGET — 33 images, each used exactly once:
 *   hero · bleed · 3 menu tabs · 5 marquee · 4 kitchen marquee · 9 gallery
 *   story · 2 chefs · room bleed · events + 2 event column · visit · closing
 * One file is intentionally unused: dining-room-artworks-01.jpg repeats the
 * hero frame. Check the SCENE, not just the filename, before placing an image.
 * Before adding an image anywhere, check it is not already spoken for below.
 */

export const venue = {
    name: 'DaNico',
    group: 'a Liberty Entertainment Group restaurant',
    tagline: ['Little Italy', 'fine dining'],
    kitchen: 'Contemporary Italian with subtle Asian influences.',
    service: 'Dinner Wednesday to Sunday',
    street: '440 College Street',
    addressFull: '440 College St, Toronto, ON M5T 1T3, in Palmerston-Little Italy.',
    postal: 'M5T 1T3',
    dressCode: 'Dress code: business casual.',
    mapUrl: 'https://maps.google.com/maps?cid=2289215928665169025',
    instagram: 'https://www.instagram.com/danico.to/',
    phone: { label: '647-800-1435', href: 'tel:+16478001435' },
    eventsPhone: { label: '647-715-1200', href: 'tel:+16477151200' },
    hours: ['Wednesday to Sunday, 5 pm to 10 pm.', 'Closed Monday and Tuesday.']
} as const;

/* ------------------------------------------------------------- accolades */

export type Accolade = {
    /** used as the alt text and as the typographic fallback */
    name: string;
    detail: string;
    /** file under public/venues/danico/awards/ — rendered once it exists */
    file: string;
};

/**
 * The logo wall, in the order DaNico shows it. These are third-party marks,
 * so nothing here imitates them: each slot renders a wordmark until the
 * official artwork is dropped in, then switches to the image automatically.
 */
export const accolades: Accolade[] = [
    { name: '50 Top Italy', detail: 'Top 5', file: 'fifty-top-italy.png' },
    { name: 'Diners’ Choice 2024', detail: 'OpenTable', file: 'opentable-diners-choice.png' },
    { name: 'DiRōNA', detail: 'Distinguished Restaurants of North America', file: 'dirona.png' },
    { name: 'Gambero Rosso', detail: 'Tre Forchette', file: 'gambero-rosso.png' },
    { name: 'The MICHELIN Guide', detail: 'One Star', file: 'michelin-guide.png' },
    { name: 'Wine Spectator', detail: 'Best of Award of Excellence', file: 'wine-spectator.png' },
    { name: 'International Hotel & Property Awards', detail: 'Shortlisted 2024', file: 'hotel-property-awards.png' },
    { name: 'Cashmere Ultraluxe', detail: 'Bathroom Guide', file: 'cashmere-ultraluxe.png' }
];

/** the three proof points written out, for the story section */
export type Award = {
    sentence: string;
    href?: string;
    linkLabel?: string;
};

export const awards: Award[] = [
    {
        sentence: 'One MICHELIN Star in the 2026 MICHELIN Guide Canada.',
        href: 'https://guide.michelin.com/ca/en/ontario/toronto/restaurant/danico',
        linkLabel: 'The MICHELIN Guide page'
    },
    {
        sentence: 'Ranked No. 3 in 50 Top Italy’s 2026 list of Italian restaurants outside Italy.',
        href: 'https://www.50topitaly.it/it/i-migliori-ristoranti-italiani-nel-mondo-2026/',
        linkLabel: 'The 2026 list'
    },
    { sentence: 'Chef Daniele Corona, named Chef of the Year 2025 by 50 Top Italy.' }
];

export const nav = [
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Private events', href: '#private-events' },
    { label: 'Visit', href: '#visit' }
] as const;

/* ---------------------------------------------------------------- photos */

export type Shot = { src: string; alt: string; focus?: string; tall?: boolean };

const g = (file: string) => `/venues/danico/gallery/${file}`;
const p = (file: string) => `/venues/danico/photos/${file}`;

export const heroPhoto = {
    src: p('dining-room-artworks-hero.png'),
    alt: 'Three large backlit artworks above a green tufted banquette, tables set in grey linen with small roses'
};

export const menuPhoto = {
    src: p('course-served-at-table-01.jpg'),
    alt: 'A hand sets down a white plate with a red-glazed shellfish tail and a crumbed piece on a table in grey linen'
};

/* NOTE: photos/dining-room-artworks-01.jpg is deliberately unused — it is the
   same frame as the hero, just the crop the old site served to phones. The
   chapter break uses a genuinely different view of the room. */
export const roomPhoto = {
    src: g('dining-room-light-sculptures-02.jpg'),
    alt: 'Three tall light sculptures on a dark wall above a marble fireplace, a long green banquette and set tables below',
    focus: '46% 50%'
};

export const visitPhoto = {
    src: p('arched-doorway-signature-01.jpg'),
    alt: 'The carved stone arch of the former bank building at night, the DaNico signature lit inside it'
};

/* ---------------------------------------------------------------- menus */

export type Dish = { name: string; detail?: string };
export type DishGroup = { heading: string; dishes: Dish[] };
export type MenuTab = { id: string; label: string; photo: Shot; groups: DishGroup[] };

export const menus: MenuTab[] = [
    {
        id: 'tasting',
        label: 'Tasting menu',
        photo: {
            src: g('filled-pasta-flower-white-plate-01.jpg'),
            alt: 'Filled pasta set like a flower around a red centre in a wide white plate',
            focus: '50% 74%'
        },
        groups: [
            {
                heading: 'Signature Tasting Menu',
                dishes: [
                    { name: 'Fresh baked artisan bread service' },
                    { name: 'Aperitivo canape selection' },
                    {
                        name: 'Sgombro, zucchine alla scapece e latte di bufala affumicato',
                        detail: 'Cured and torched saba mackerel, zucchine alla scapece and smoked buffalo milk foam'
                    },
                    { name: 'Anatra speziata, prugne marinate, carote ed erbe amare' },
                    { name: 'Ravioli arrosto anni ’80' },
                    {
                        name: 'Spigola al green curry, cozze, peperoncini verdi e kumquat',
                        detail: 'Chilean sea bass in a light green curry, B.C. honey mussel sauce, crispy shishito peppers, tzatziki and kumquat compote'
                    },
                    {
                        name: 'Manzo, castagne, scalogno in pancetta e salsa Sichuan',
                        detail: 'Wagyu tenderloin marinated 12 hours, gently charcoal grilled, dark shallot wrapped in pancetta tesa, Avellino chestnut puree, Casaloma Swiss chard and Sichuan pepper jus'
                    },
                    { name: 'Hit the Chef' },
                    { name: 'Coccole finali' }
                ]
            }
        ]
    },
    {
        id: 'prixfixe',
        label: 'Prix fixe',
        photo: {
            src: g('beef-fresh-wasabi-01.jpg'),
            alt: 'Seared rare beef with dark crumbs and a green sauce on a white plate, a smoking stone bowl and a fresh wasabi root on a board behind',
            focus: '50% 62%'
        },
        groups: [
            {
                heading: 'Antipasti',
                dishes: [
                    {
                        name: 'Sgombro, zucchine alla scapece e latte di bufala affumicato',
                        detail: 'Cured and torched saba mackerel, zucchine alla scapece and smoked buffalo milk foam'
                    },
                    {
                        name: 'Gamberi rosa, salsa moqueca, lime e tapioca',
                        detail: 'Japanese amaebi shrimp crudo, moqueca sauce, tomato seed and green pepper salad, crispy puffed tapioca with seaweed and espelette'
                    },
                    { name: 'Anatra speziata, prugne marinate, carote ed erbe amare' },
                    {
                        name: 'Uovo biologico + kombucha',
                        detail: 'Murray’s Farm egg sous vide at 65 degrees, seasonal seared vegetables, tonburi caviar'
                    }
                ]
            },
            {
                heading: 'Primi',
                dishes: [
                    {
                        name: 'Capellini Milano, coniglio, cacio di bosco e wasabi',
                        detail: 'Felicetti capellini, braised rabbit ragu from Arthur, Ontario, fresh wasabi gremolata, Tuscan cacio di bosco'
                    },
                    { name: 'Ravioli arrosto anni ’80' },
                    {
                        name: 'Riso Riserva San Massimo alla puttanesca',
                        detail: 'With roasted tomato paste, Cantabrico boqueron, Taggiasche olive, Pantelleria caper leaves, chervil foam'
                    },
                    {
                        name: 'Spaghettoni ai funghi locali e tartufo nero',
                        detail: 'Pastificio Mancini spaghettoni cooked in an extraction of organic Ontario mushrooms, Parmigiano Reggiano aged 24 months, fresh Italian black truffle'
                    }
                ]
            },
            {
                heading: 'Secondi',
                dishes: [
                    { name: 'Orata, finocchio sotto cenere, arancia rossa e caviale' },
                    {
                        name: 'Spigola al green curry, cozze, peperoncini verdi e kumquat',
                        detail: 'Chilean sea bass in a light green curry, B.C. honey mussel sauce, crispy shishito peppers, tzatziki and kumquat compote'
                    },
                    {
                        name: 'Manzo, castagne, scalogno in pancetta e salsa Sichuan',
                        detail: 'Wagyu tenderloin marinated 12 hours, gently charcoal grilled, dark shallot wrapped in pancetta tesa, Avellino chestnut puree, Casaloma Swiss chard and Sichuan pepper jus'
                    },
                    { name: 'Piccione, mela, spugnole e cioccolato' },
                    {
                        name: 'Bistecca di cavolfiore',
                        detail: 'Cauliflower steak marinated in soy sauce and organic maple syrup, chimichurri, puffed quinoa, amaranth lettuce, aceto balsamico di Modena aged 25 years'
                    }
                ]
            }
        ]
    },
    {
        id: 'dolci',
        label: 'Dolci',
        photo: {
            src: g('strawberry-dessert-01.jpg'),
            alt: 'A strawberry dessert with a white quenelle in a pink balloon-shaped bowl on marble',
            tall: true
        },
        groups: [
            {
                heading: 'Dolci',
                dishes: [
                    { name: 'Hit the Chef' },
                    {
                        name: 'Bosco delle fragole',
                        detail: 'Ontario strawberry panna cotta, goat yogurt, timut pepper foam, almond sable, strawberry mochi, candied celery'
                    },
                    { name: 'Terra' },
                    {
                        name: 'La nostra selezione di formaggi',
                        detail: 'Daily cheese selection, organic nuts, dates, local honey, beet sourdough'
                    }
                ]
            }
        ]
    }
];

export const menuNote = 'Sommelier-led wine pairing with the tasting menu.';

/* -------------------------------------------------------------- marquee */

/** the plates, looping under the menu — kitchen work, nothing architectural */
export const marquee: Shot[] = [
    { src: g('canapes-on-marble-01.jpg'), alt: 'Four canapes on small white ceramic pieces on white marble' },
    { src: g('filled-pasta-broth-01.jpg'), alt: 'Small filled pasta in a golden broth with mint leaves' },
    { src: g('breads-and-pastries-01.jpg'), alt: 'A white plate of small breads and buns with tall crisp tuiles' },
    { src: g('gold-bowl-course-01.jpg'), alt: 'A course in a gold filigree bowl set in a dark faceted dish' },
    { src: g('crisp-nest-wavy-white-bowl-01.jpg'), alt: 'A crisp nest with red slices on a pale cream' }
];

/* The second strip, under the chefs. One plates budget split in two:
 * these four show the kitchen at work, so they sit after the portraits
 * rather than under the menu. Still no photograph used twice. */
export const marqueeKitchen: Shot[] = [
    { src: g('egg-course-caviar-spoon-01.jpg'), alt: 'A hand spoons caviar onto a soft egg course' },
    { src: g('sauce-pour-leaf-caviar-marble-01.jpg'), alt: 'Sauce poured beside a dark green leaf and caviar' },
    {
        src: g('green-course-from-above-01.jpg'),
        alt: 'Pink slices and dark dots on a green sauce, from above',
        /* the top 26% of this frame is an unlit band; in a 4/3 cell exactly
           half the height survives, so anything under 52% shows it */
        focus: '50% 62%'
    },
    {
        src: g('canapes-table-for-two-01.jpg'),
        alt: 'A table set for two: canapes on small white dishes and a purple rose in a white vase',
        focus: '56% 50%'
    }
];

/* -------------------------------------------------------------- gallery */

/** the rooms — ten frames, deliberately compact */
export const gallery: Shot[] = [
    {
        src: g('signature-wall-chandelier-01.jpg'),
        alt: 'A cluster of glass pendant lights before a patterned tile wall, the DaNico signature lit below'
    },
    {
        src: g('dining-room-artworks-wide-02.jpg'),
        alt: 'The dining room at night: framed artworks above a green tufted banquette and floral velvet booths'
    },
    {
        src: g('wooden-doors-tile-wall-bulbs-01.jpg'),
        alt: 'Tall wooden double doors under a patterned tile wall and a cluster of hanging bulbs'
    },
    {
        src: g('dining-room-copper-column-02.jpg'),
        alt: 'A tall copper column lit from below between floral booths and set tables'
    },
    {
        src: g('caviar-course-stemmed-glass-rose-01.jpg'),
        alt: 'A round of caviar and a white cream with violet petals, a purple rose behind',
        focus: '50% 72%',
        tall: true
    },
    {
        src: g('sauce-pour-dish-on-stone-01.jpg'),
        alt: 'A hand pours sauce from a small white jug over a dish set on a dark stone',
        focus: '50% 86%',
        tall: true
    },
    {
        src: g('four-glasses-marble-02.jpg'),
        alt: 'Four drinks on a marble table in low sunlight',
        focus: '50% 88%',
        tall: true
    },
    {
        src: g('table-two-plates-purple-rose-01.jpg'),
        alt: 'Two plated courses on a table in grey linen, a stemmed glass and a purple rose in a white vase',
        focus: '45% 50%'
    },
    {
        src: g('wine-vault-cellar-01.jpg'),
        alt: 'The cellar seen through its glass door, racks along both walls under a gold glass chandelier',
        focus: '50% 38%',
        tall: true
    }
];

/* ---------------------------------------------------------------- story */

export const story = {
    heading: ['In a historic', 'bank building'],
    body: 'Built in the early 1900s, dimly lit, with soaring ceilings and bold artwork. Wine is kept in the old vault.',
    photo: {
        src: p('dining-room-whole-lit-01.jpg'),
        alt: 'The high dining room lit at night: tall light sculptures, a copper column before an orange panel, floral booths and framed artworks'
    }
};

export const chefs = [
    {
        name: 'Chef Daniele Corona',
        line: 'Executive Chef and partner at Michelin-starred DaNico.',
        note: 'Named Chef of the Year 2025 by 50 Top Italy.',
        src: p('chef-at-the-pass-01.jpg'),
        alt: 'Chef Daniele Corona in a white jacket smiles at the marble pass, cooks working behind him',
        focus: '50% 20%'
    },
    {
        name: 'Chef Davide Ciavattella',
        line: 'Chef de cuisine at Michelin-starred Don Alfonso 1890.',
        src: p('chef-davide-ciavattella-01.jpg'),
        alt: "Chef Davide Ciavattella in a white chef's jacket in the kitchen, a cook and the city through the windows behind",
        focus: '50% 20%'
    }
] as const;

/* -------------------------------------------------------- private events */

export const privateEvents = {
    seated: '62',
    seatedLabel: 'Guests seated',
    heading: 'Private events at DaNico',
    standing: 'Or receptions for up to 110 standing.',
    team: [
        'Our events team plans bespoke menus and wine pairings with you.',
        'Send your date and guest count to start.'
    ],
    photo: {
        src: p('dining-room-daylight-long-table-01.jpg'),
        alt: 'The dining room by day: a long table set for a group before a green tufted banquette and tall windows'
    },
    notice: 'We use the details you send here to reply to your enquiry and plan your event with you. Tripleseat, the events system we use, receives and keeps them for DaNico and may store them in the United States. If you came from an ad, its click id is saved with your enquiry.',
    newsletter:
        'The newsletter box in the form is optional and starts unticked. Tick it only if you want news and offers by email from DaNico. You can unsubscribe at any time, from any email or by calling 647-800-1435. DaNico, 440 College St, Toronto, ON M5T 1T3.',
    hint: 'Planning a personal occasion? Simply write “Personal” under Company. Phone: 10 digits, like 4165550123.'
} as const;

/** the events column: equal-width frames stacked under the copy, so the left
 *  side carries down alongside the long form instead of stopping short */
export const eventPhotos: Shot[] = [
    {
        src: g('dining-room-bookcase-angle-02.jpg'),
        alt: 'Set tables with small pink flowers between floral booths and green chairs'
    },
    {
        src: g('dining-room-booths-sculptures-02.jpg'),
        alt: 'Floral velvet booths and set tables under tall light sculptures, a lit copper column at the far end'
    }
];

/* -------------------------------------------------------------- closing */

export const closing = {
    photo: {
        src: p('dining-room-sculpted-column-01.jpg'),
        alt: 'The dining room at night: a tall carved column lit from below, booths in floral velvet and a round table'
    }
};
