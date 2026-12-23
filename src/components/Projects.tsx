type Project = {
  title: string
  category: string
  description: string
  image: string
  imageAlt: string
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      category: 'WEB DEVELOPMENT',
      description:
        'A modern shopping experience designed to help brands sell smarter and grow faster.',
      image: '/images/ecommerce.jpg',
      imageAlt: 'E-commerce website interface for an online store',
    },
    {
      title: 'Fintech Dashboard',
      category: 'UI/UX DESIGN',
      description:
        'A clean financial dashboard to simplify data and help users make better decisions.',
      image: '/images/fintech.jpg',
      imageAlt: 'Fintech dashboard interface for viewing financial data',
    },
    {
      title: 'Brand Identity',
      category: 'BRANDING',
      description:
        'A distinctive visual identity designed to help a brand stand out and connect with its audience.',
      image: '/images/branding.jpg',
      imageAlt: 'Modern brand identity and visual branding design',
    },
  ]

  return (
    <section
      id='projects'
      className={[
        'bg-white text-gray-950 py-24 px-6',
        'dark:text-white dark:bg-gray-950',
      ].join(' ')}
    >
      <div className='text-center'>
        <div
          className={[
            'inline-flex mx-auto border border-gray-300',
            'dark:border-gray-700 rounded-full px-6 py-3',
            'tracking-widest text-xs text-lime-400',
          ].join(' ')}
        >
          OUR PORTFOLIO
        </div>
        <h2 className='text-3xl font-bold mt-6 md:text-5xl'>Selected Work</h2>
        <p className='mt-4 mx-auto max-w-2xl text-base md:text-lg text-gray-700 dark:text-gray-400'>
          A collection of digital experiences we've crafted for ambitious
          brands.
        </p>
      </div>
      <div className='mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl'>
        {projects.map((project) => (
          <article
            key={project.title}
            className={[
              'rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800',
              'dark:hover:border-gray-700 hover:border-gray-400 transition-colors group',
            ].join(' ')}
          >
            <div className='aspect-video bg-gradient-to-br from-gray-800 to-gray-950'>
              <img
                src={project.image}
                alt={project.imageAlt}
                className='w-full object-cover md:group-hover:scale-110 active:scale-105 aspect-video transition-transform duration-500 group-hover:scale-110'
              />
            </div>
            <div className='p-6'>
              <div className='text-sm text-lime-400'>{project.category}</div>
              <h3 className='mt-3 text-xl text-gray-950 dark:text-white font-bold'>
                {project.title}
              </h3>
              <p className='mt-3 text-gray-600 dark:text-gray-400'>
                {project.description}
              </p>
              <a
                href='#projects'
                className={[
                  'mt-5 inline-flex items-center gap-2',
                  'text-gray-950 dark:text-white',
                  'md:hover:text-lime-500 dark:md:hover:text-lime-400',
                  'active:text-lime-500 dark:active:text-lime-400',
                  'transition-colors duration-300 group/link',
                ].join(' ')}
              >
                View Project
                <span className='transition-transform md:group-hover/link:translate-x-2 duration-300 group-hover/link:translate-x-2'>
                  →
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
