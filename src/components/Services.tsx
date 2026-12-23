import type { LucideIcon } from 'lucide-react'
import { Monitor, Code2, Fingerprint } from 'lucide-react'

type Service = {
  title: string
  description: string
  icon: LucideIcon
  image: string
  imageAlt: string
}

const Services = () => {
  const services: Service[] = [
    {
      title: 'Web Design',
      description: 'Designing beautiful and user-friendly digital experiences.',
      icon: Monitor,
      image: '/images/services-web-design.webp',
      imageAlt: 'Modern website design and user interface showcase',
    },
    {
      title: 'Web Development',
      description: 'Building fast, responsive, and modern websites.',
      icon: Code2,
      image: '/images/services-web-development.webp',
      imageAlt: 'Modern responsive website development showcase',
    },
    {
      title: 'Brand Identity',
      description:
        'Creating unique visual identities that make brands memorable.',
      icon: Fingerprint,
      image: '/images/services-brand-identity.webp',
      imageAlt: 'Creative brand identity and visual design showcase',
    },
  ]
  return (
    <section
      id='services'
      className={[
        'px-6 bg-gray-50 text-gray-950 dark:bg-gray-950',
        'dark:text-white py-24 transition-colors duration-300',
      ].join(' ')}
    >
      <div className='mx-auto max-w-7xl'>
        <div className='text-center'>
          <span
            className={[
              'inline-flex rounded-full px-6 py-3 text-lime-400 text-xs',
              'border border-gray-300 dark:border-gray-700 tracking-widest ',
            ].join(' ')}
          >
            OUR SERVICES
          </span>
          <h2 className='mt-6 text-4xl md:text-5xl font-bold'>What We Do</h2>
          <p className='mt-4 mx-auto max-w-2xl text-gray-600 dark:text-gray-400'>
            We help brands grow through creative design, modern technology, and
            digital experiences that make an impact.
          </p>
        </div>
      </div>
      <div className='mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {services.map((service) => {
          const Icon = service.icon

          return (
            <article
              key={service.title}
              className={[
                'flex flex-col dark:bg-gray-950 rounded-2xl duration-300 md:hover:-translate-y-2',
                'justify-start p-8 border-gray-200 dark:border-gray-800 bg-white active:scale-[0.98]',
                'group border hover:border-lime-400 hover:dark:border-lime-400 transition-colors',
              ].join(' ')}
            >
              <div className='mb-6 overflow-hidden rounded-xl'>
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className={[
                    'w-full object-cover transition-transform duration-500',
                    'md:group-hover:scale-110 active:scale-105 aspect-auto',
                  ].join(' ')}
                />
              </div>
              <Icon
                className={[
                  'mb-4 items-center justify-center w-14 h-14 rounded-xl bg-lime-400/10 duration-300',
                  'border flex border-lime-400/20 text-lime-500 dark:text-lime-400 transition-all ',
                  'group-hover:bg-lime-400 group-hover:text-gray-950 group-hover:scale-110',
                ].join(' ')}
                size={28}
                strokeWidth={1.8}
              />
              <h3
                className={[
                  'text-xl font-bold text-gray-950 dark:text-white transition-colors',
                  'duration-300 group-hover:text-lime-500 dark:group-hover:text-lime-400',
                ].join(' ')}
              >
                {service.title}
              </h3>
              <p className='mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400'>
                {service.description}
              </p>
              <a
                href='#contact'
                className={[
                  'mt-6 inline-flex items-center font-medium text-sm text-gray-950 dark:text-white transition-colors duration-300',
                  'gap-2 md:hover:text-lime-500 dark:md:hover:text-lime-400 active:text-lime-500 dark:active:text-lime-400',
                ].join(' ')}
              >
                Learn More
                <span className='transition-transform duration-300 md:hover:translate-x-2 active:translate-x-2'>
                  →
                </span>
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Services
