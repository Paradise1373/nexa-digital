import {
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaGithub,
} from 'react-icons/fa6'

const Footer = () => {
  const socials = [
    { title: 'Instagram', href: '#', icon: FaInstagram },
    { title: 'LinkedIn', href: '#', icon: FaLinkedinIn },
    { title: 'Telegram', href: '#', icon: FaTelegram },
    { title: 'GitHub', href: '#', icon: FaGithub },
  ]

  return (
    <footer
      className={[
        'px-6 py-16 bg-white text-gray-950 duration-300',
        'dark:bg-gray-950 dark:text-white transition-colors',
      ].join(' ')}
    >
      <div className='mx-auto max-w-7xl grid grid-cols-1 gap-10 md:grid-cols-3'>
        <div className='max-w-sm space-y-4'>
          <a href='#home' className='text-3xl font-extrabold tracking-wider'>
            NEXA<span className='text-lime-400'>.</span>
          </a>
          <p className='text-sm leading-7 text-gray-500 dark:text-gray-400'>
            Building modern digital experiences through creative design and
            innovative development.
          </p>
        </div>
        <div className='space-y-4'>
          <h3 className='text-xl text-lime-500 font-bold'>Quick Links</h3>
          <ul className='space-y-3'>
            {[
              { title: 'Home', href: '#home' },
              { title: 'Services', href: '#services' },
              { title: 'Projects', href: '#projects' },
              { title: 'About', href: 'about' },
              { title: 'Contact', href: 'contact' },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={[
                    'text-sm duration-200 text-gray-500 hover:text-lime-500',
                    'transition-colors dark:text-gray-400 dark:hover:text-lime-400',
                  ].join(' ')}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className='space-y-4'>
          <h3 className='text-xl text-lime-500 font-bold'>Follow Us</h3>
          <ul className='space-y-3'>
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <li key={social.title}>
                  <a
                    href={social.href}
                    className={[
                      'group flex gap-3 text-sm duration-200 text-gray-500 hover:text-lime-500',
                      'transition-colors dark:text-gray-400 dark:hover:text-lime-400',
                    ].join(' ')}
                  >
                    <Icon
                      size={18}
                      className='transition-transform duration-400 group-hover:scale-125'
                    />
                    {social.title}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        <div
          className={[
            'mt-4 px-10 border-t pt-6 border-gray-500 dark:border-gray-800 md:flex-row',
            'md:col-span-3 flex flex-col items-center justify-between gap-3 text-center',
          ].join(' ')}
        >
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            © 2026 NEXA DIGITAL. All rights reserved.
          </p>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            Designed with <span className='text-lime-500'>♥</span> by NEXA
          </p>
        </div>
      </div>
    </footer>
  )
}
export default Footer
