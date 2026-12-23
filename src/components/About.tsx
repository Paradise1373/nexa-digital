const About = () => {
  return (
    <section
      id='about'
      className={[
        'px-6 py-24 bg-white text-gray-950 duration-300',
        'transition-colors dark:bg-gray-950 dark:text-white',
      ].join(' ')}
    >
      <div className='mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 items-center gap-16'>
        <div
          className={[
            'relative overflow-hidden rounded-3xl border border-gray-200',
            'group dark:border-gray-800 bg-gray-100 dark:bg-gray-900',
          ].join(' ')}
        >
          <img
            src='/images/NEXA Digital Neon Headquarters at Night.webp'
          // src='/images/NEXA Digital Neon Headquarters at Night.png'
            alt='NEXA DIGITAL creative workspace'
            className='w-full aspect-[4/5] object-cover transition-transform duration-700 md:group-hover:scale-105'
          />
          <div
            className={[
              'absolute px-5 py-4 bottom-5 left-5 flex items-center gap-3 rounded-xl',
              'border border-white/10 bg-gray-950/85 shadow-x backdrop-blur-md',
            ].join(' ')}
          >
            <span className='h-3 w-3 rounded-full bg-lime-400' />
            <div>
              <p className='text-sm font-bold text-white'>NEXA DIGITAL</p>
              <p className='mt-1 text-xs text-gray-400'>
                Creative Digital Agency
              </p>
            </div>
          </div>
        </div>
        <div>
          <span className='text-sm font-semibold tracking-[0.3em] text-lime-500'>
            ABOUT NEXA
          </span>
          <h2 className='mt-4 text-3xl font-bold leading-tight md:text-5xl'>
            We Build Digital <span className='text-lime-400'>Experiences</span>
          </h2>
          <p className='mt-6 leading-8 max-w-xl text-gray-800 dark:text-gray-400'>
            NEXA DIGITAL is a creative digital agency focused on building modern
            websites, unique brand identities, and meaningful digital
            experiences that help businesses grow.
          </p>
          <a
            href='#contact'
            className={[
              'mt-8 inline-flex items-center gap-3 rounded-full bg-lime-400 px-7 font-semibold',
              'py-3 text-gray-950 transition-all duration-400 hover:bg-lime-300 hover:gap-8',
            ].join(' ')}
          >
            Let's Talk<span>→</span>
          </a>
          <div className='mt-12 grid grid-cols-2 gap-6 border-t border-gray-200 dark:border-gray-800 pt-8'>
            <div>
              <h3
                className={[
                  'text-3xl font-bold text-lime-400 transition-transform',
                  'duration-300 md:hover:scale-110 md:hover:origin-left',
                ].join(' ')}
              >
                3+
              </h3>
              <p className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
                Core Services
              </p>
            </div>
            <div>
              <h3
                className={[
                  'text-3xl font-bold text-lime-400 transition-transform',
                  'duration-300 md:hover:scale-110 md:hover:origin-left',
                ].join(' ')}
              >
                100%
              </h3>
              <p className='mt-2 text-sm text-gray-500 dark:text-gray-500'>
                Creative Focus
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
