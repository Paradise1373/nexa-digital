import { useState, useEffect, useRef } from 'react'
import { Sun, Moon } from 'lucide-react'

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
  const [activeLink, setActiveLink] = useState<string>('#home')
  const [isDark, setIsDark] = useState<boolean>(true)
  const navRef = useRef<HTMLElement | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const handleClick = (event: PointerEvent): void => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handleClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMenuOpen])

  return (
    <header>
      <nav
        ref={navRef}
        aria-label='Main navigation'
        className={[
          'flex flex-col',
          'bg-white text-gray-950',
          'dark:bg-gray-900 dark:text-white',
          'transition-colors duration-300',
        ].join(' ')}
      >
        <div className='flex items-center justify-between px-6 py-4'>
          <div>
            <span className='hidden text-2xl font-bold md:inline'>
              NEXA Digital.
            </span>
            <span className='md:hidden text-2xl font-bold'>NEXA.</span>
          </div>

          {/* Desktop navigation */}
          <ul className='hidden md:flex gap-16 text-gray-400'>
            <li>
              <a
                href='#home'
                className={[
                  'relative inline-block pb-1',
                  'hover:text-white transition-colors duration-300',
                  'after:content-[""] after:absolute after:left-0 after:bottom-0',
                  'after:h-0.5 after:w-full after:bg-lime-400',
                  'after:origin-left after:scale-x-0',
                  'after:transition-transform after:duration-300',
                  'hover:after:scale-x-100',
                ].join(' ')}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href='#services'
                className={[
                  'relative inline-block pb-1',
                  'hover:text-white transition-colors duration-300',
                  'after:content-[""] after:absolute after:left-0 after:bottom-0',
                  'after:h-0.5 after:w-full after:bg-lime-400',
                  'after:origin-left after:scale-x-0',
                  'after:transition-transform after:duration-300',
                  'hover:after:scale-x-100',
                ].join(' ')}
              >
                Services
              </a>
            </li>
            <li>
              <a
                href='#projects'
                className={[
                  'relative inline-block pb-1',
                  'hover:text-white transition-colors duration-300',
                  'after:content-[""] after:absolute after:left-0 after:bottom-0',
                  'after:h-0.5 after:w-full after:bg-lime-400',
                  'after:origin-left after:scale-x-0',
                  'after:transition-transform after:duration-300',
                  'hover:after:scale-x-100',
                ].join(' ')}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href='#about'
                className={[
                  'relative inline-block pb-1',
                  'hover:text-white transition-colors duration-300',
                  'after:content-[""] after:absolute after:left-0 after:bottom-0',
                  'after:h-0.5 after:w-full after:bg-lime-400',
                  'after:origin-left after:scale-x-0',
                  'after:transition-transform after:duration-300',
                  'hover:after:scale-x-100',
                ].join(' ')}
              >
                About
              </a>
            </li>
          </ul>

          {/* Mobile menu button + dropdown */}
          <div className='relative md:hidden'>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type='button'
              ref={menuButtonRef}
              aria-expanded={isMenuOpen}
              aria-controls='mobile-menu'
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              className={[
                'rounded-md bg-lime-400 hover:bg-lime-200',
                'focus-visible:outline-2 focus-visible:outline-lime-400',
                'px-4 py-2 text-gray-950 font-semibold cursor-pointer',
              ].join(' ')}
            >
              {isMenuOpen ? 'Close' : 'Menu'}
            </button>
            <ul
              id='mobile-menu'
              inert={!isMenuOpen}
              aria-hidden={!isMenuOpen}
              className={[
                'absolute left-1/2 top-full z-50 w-40',
                'md:hidden bg-white -translate-x-1/2 dark:bg-gray-900',
                'flex flex-col items-center text-center gap-5 px-6',
                'overflow-hidden',
                'transition-[max-height,opacity,transform,padding]',
                'duration-300 ease-in-out',
                isMenuOpen
                  ? 'max-h-[500px] opacity-100 py-6 translate-y-2 border border-gray-200 dark:border-gray-800 rounded-xl shadow-lg'
                  : 'max-h-0 py-0 opacity-0 -translate-y-3 pointer-events-none border-0',
              ].join(' ')}
            >
              <li>
                <a
                  href='#home'
                  onClick={() => {
                    setActiveLink('#home')
                    setIsMenuOpen(false)
                  }}
                  className={[
                    'relative inline-block pb-1',
                    'text-gray-700 dark:text-gray-300',
                    'hover:text-gray-950 dark:hover:text-white',
                    'transition-colors duration-300',
                    'after:content-[""] after:absolute after:left-0 after:bottom-0',
                    'after:h-0.5 after:w-full after:bg-lime-400',
                    'after:origin-left after:transition-transform after:duration-300',
                    activeLink === '#home'
                      ? 'after:scale-x-100'
                      : 'after:scale-x-0 hover:after:scale-x-100',
                  ].join(' ')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href='#services'
                  onClick={() => {
                    setActiveLink('#services')
                    setIsMenuOpen(false)
                  }}
                  className={[
                    'relative inline-block pb-1',
                    'text-gray-700 dark:text-gray-300',
                    'hover:text-gray-950 dark:hover:text-white',
                    'transition-colors duration-300',
                    'after:content-[""] after:absolute after:left-0 after:bottom-0',
                    'after:h-0.5 after:w-full after:bg-lime-400',
                    'after:origin-left after:transition-transform after:duration-300',
                    activeLink === '#services'
                      ? 'after:scale-x-100'
                      : 'after:scale-x-0 hover:after:scale-x-100',
                  ].join(' ')}
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href='#projects'
                  onClick={() => {
                    setActiveLink('#projects')
                    setIsMenuOpen(false)
                  }}
                  className={[
                    'relative inline-block pb-1',
                    'text-gray-700 dark:text-gray-300',
                    'hover:text-gray-950 dark:hover:text-white',
                    'transition-colors duration-300',
                    'after:content-[""] after:absolute after:left-0 after:bottom-0',
                    'after:h-0.5 after:w-full after:bg-lime-400',
                    'after:origin-left after:transition-transform after:duration-300',
                    activeLink === '#projects'
                      ? 'after:scale-x-100'
                      : 'after:scale-x-0 hover:after:scale-x-100',
                  ].join(' ')}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href='#about'
                  onClick={() => {
                    setActiveLink('#about')
                    setIsMenuOpen(false)
                  }}
                  className={[
                    'relative inline-block pb-1',
                    'text-gray-700 dark:text-gray-300',
                    'hover:text-gray-950 dark:hover:text-white',
                    'transition-colors duration-300',
                    'after:content-[""] after:absolute after:left-0 after:bottom-0',
                    'after:h-0.5 after:w-full after:bg-lime-400',
                    'after:origin-left after:transition-transform after:duration-300',
                    activeLink === '#about'
                      ? 'after:scale-x-100'
                      : 'after:scale-x-0 hover:after:scale-x-100',
                  ].join(' ')}
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile phone button */}
          <a
            href='#contact'
            aria-label='تماس با ما'
            className={[
              'flex items-center justify-center',
              'w-10 h-10 rounded-full md:hidden',
              'bg-lime-400 text-gray-950',
              'hover:bg-lime-200 transition-colors',
            ].join(' ')}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='20'
              height='20'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path
                d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79
              0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79
              0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2
              1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09
              9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1
              2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92z'
              />
            </svg>
          </a>

          {/* Theme toggle + desktop CTA */}
          <div className='flex items-center gap-4'>
            <button
              type='button'
              onClick={() => setIsDark(!isDark)}
              aria-label={
                isDark ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className={[
                'flex items-center justify-center',
                'w-10 h-10 rounded-full',
                'text-gray-950 dark:text-white',
                'hover:text-gray-950 dark:hover:text-white',
                'hover:bg-white dark:hover:bg-gray-900',
                'transition-colors duration-300 cursor-pointer',
              ].join(' ')}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a
              className={[
                'hidden md:inline-flex',
                'px-5 py-2 bg-white text-black rounded-full',
                'hover:bg-gray-200 transition-colors',
              ].join(' ')}
              href='#contact'
            >
              Let's Talk
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default NavBar
