'use client'

import { useTheme } from 'next-themes';
import StaggeredMenu from '../../Reactbits/StaggeredMenu/StaggeredMenu';

const Navigation = () => {
    const { theme, setTheme } = useTheme();

    const menuItems = [
        { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
        { label: 'Fish', ariaLabel: 'Learn about us', link: '/fish' },
        { label: 'Drink', ariaLabel: 'View our services', link: '/drink' },
        { label: 'Menu', ariaLabel: 'View our services', link: '/menu' },
        { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
    ];

    const socialItems = [
        { label: 'Twitter', link: 'https://twitter.com' },
        { label: 'Instagram', link: 'https://github.com' },
        { label: 'Facebook', link: 'https://linkedin.com' }
    ];
    return (
        <div className='bg-[#1a1a1a] overflow-x-hidden'>
            <StaggeredMenu
                position="right"
                items={menuItems}
                socialItems={socialItems}
                displaySocials={true}
                displayItemNumbering={true}
                menuButtonColor="#fff"
                openMenuButtonColor="#fff"
                changeMenuColorOnOpen={true}
                colors={['#B19EEF', '#5227FF']}
                logoUrl="/path-to-your-logo.svg"
                accentColor={theme === 'light' ? 'oklch(66.6% 0.179 58.318)' : theme === 'dark' ? 'oklch(89.7% 0.196 126.665)' : 'oklch(66.6% 0.179 58.318)'}
                onMenuOpen={() => {}}
                onMenuClose={() => {}}
            />
        </div>
    )
}

export default Navigation