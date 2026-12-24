'use client';

import { useRef, useState } from 'react';

import Image from 'next/image';

import { menuNote, menus, venue } from '@/lib/danico/content';

const MenuSection = () => {
    const [active, setActive] = useState(menus[0].id);
    const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

    const onKeyDown = (e: React.KeyboardEvent) => {
        const i = menus.findIndex((m) => m.id === active);
        let next = i;
        if (e.key === 'ArrowRight') next = (i + 1) % menus.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + menus.length) % menus.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = menus.length - 1;
        else return;

        e.preventDefault();
        setActive(menus[next].id);
        tabRefs.current[menus[next].id]?.focus();
    };

    return (
        <section id='menu' className='dn-menu' aria-labelledby='dn-menu-h'>
            <div className='dn-shell dn-menu-layout'>
                {/* one plate per menu, cross-faded as the tabs change */}
                <div className='dn-menu-art' aria-hidden='true'>
                    {menus.map((menu) => (
                        <Image
                            key={menu.id}
                            className='dn-menu-art-img'
                            data-on={menu.id === active}
                            src={menu.photo.src}
                            alt=''
                            fill
                            /* The frame is portrait but two of these plates are
                               landscape, so object-fit:cover scales them up to
                               meet the HEIGHT. The browser picks a candidate
                               from the width alone, so this is deliberately far
                               wider than the 34vw column — otherwise the
                               landscape shots arrive at ~350px tall for a 540px
                               frame and look soft. */
                            sizes='(min-width: 1100px) 56vw, 100vw'
                            quality={80}
                            style={{ objectFit: 'cover', objectPosition: menu.photo.focus ?? '50% 50%' }}
                        />
                    ))}
                </div>

                <div className='dn-menu-body'>
                    <div className='dn-menu-head'>
                        <p className='dn-eyebrow'>Three courses in the prix fixe, your choice</p>
                        <h2 id='dn-menu-h' className='dn-title'>
                            Tasting menu or prix fixe
                        </h2>
                    </div>

                    <div className='dn-tablist' role='tablist' aria-label='Menus' onKeyDown={onKeyDown}>
                        {menus.map((menu) => (
                            <button
                                key={menu.id}
                                ref={(el) => {
                                    tabRefs.current[menu.id] = el;
                                }}
                                type='button'
                                role='tab'
                                id={`dn-tab-${menu.id}`}
                                className='dn-tab'
                                aria-controls={`dn-panel-${menu.id}`}
                                aria-selected={menu.id === active}
                                tabIndex={menu.id === active ? 0 : -1}
                                onClick={() => setActive(menu.id)}>
                                {menu.label}
                            </button>
                        ))}
                    </div>

                    {/* All three panels stay in layout, stacked in one grid cell, so
                        the block is always as tall as the longest menu and nothing
                        below it moves when a tab is clicked. The inactive ones are
                        visibility:hidden rather than [hidden] — that keeps them out
                        of the accessibility tree and off the tab order while still
                        letting them hold the height open. */}
                    <div className='dn-menu-scroll'>
                        {menus.map((menu) => (
                            <div
                                key={menu.id}
                                role='tabpanel'
                                id={`dn-panel-${menu.id}`}
                                aria-labelledby={`dn-tab-${menu.id}`}
                                data-on={menu.id === active}
                                tabIndex={menu.id === active ? 0 : -1}>
                                <div className='dn-groups' data-count={menu.groups.length}>
                                    {menu.groups.map((group) => (
                                        <div key={group.heading}>
                                            <h3 className='dn-group-h'>{group.heading}</h3>
                                            <ul className='dn-dishes'>
                                                {group.dishes.map((dish) => (
                                                    <li key={dish.name}>
                                                        <span className='dn-dish-name'>{dish.name}</span>
                                                        {dish.detail ? (
                                                            <span className='dn-dish-detail'>
                                                                {dish.detail}
                                                            </span>
                                                        ) : null}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className='dn-menu-foot'>
                        <p className='dn-menu-note'>{menuNote}</p>
                        <div className='dn-menu-cta'>
                            <a className='dn-btn dn-btn-solid' href='#reserve'>
                                Book a table
                            </a>
                            <a className='dn-btn dn-btn-ghost' href={venue.phone.href}>
                                {venue.phone.label}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MenuSection;
