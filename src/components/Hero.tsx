const Hero = () => {
  return (
    <section
      id='home'
      className={[
        'flex flex-col text-center bg-white text-gray-950 min-h-[calc(100vh-72px)]',
        'dark:bg-gray-950 dark:text-white justify-center items-center',
      ].join(' ')}
    >
      <div
        className={[
          'rounded-full border border-gray-300 px-4 tracking-widest',
          'py-2 text-xs text-lime-700 dark:border-gray-700',
        ].join(' ')}
      >
        CREATIVE DIGITAL AGENCY
      </div>
      <h1 className='font-bold text-3xl md:text-6xl lg:text-7xl max-w-5xl px-4 py-6 leading-tight tracking-tight'>
        We Build Digital Experiences That Move Brands
        <span className='text-lime-400'> Forward </span>.
      </h1>
      <p className='text-gray-600 px-4 py-2 max-w-xl dark:text-gray-400'>
        We help ambitious brands grow through thoughtful design, modern
        technology, and digital experiences that make an impact.
      </p>
      <div className='flex flex-wrap justify-center gap-4 mt-8'>
        <a
          href='#projects'
          className={[
            'bg-lime-400 text-gray-950 px-6 py-3 rounded-full',
            'font-semibold hover:bg-lime-300 transition-colors',
          ].join(' ')}
        >
          View Our Work
        </a>
        <a
          href='#contact'
          className={[
            'border border-gray-300 dark:border-gray-300 rounded-full px-6',
            'py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
          ].join(' ')}
        >
          Let's Talk
        </a>
      </div>
    </section>
  )
}
export default Hero
