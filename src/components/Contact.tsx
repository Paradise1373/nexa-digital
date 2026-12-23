import { useRef, useEffect } from 'react'
import { useForm, ValidationError } from '@formspree/react'

import { Monitor, Code2, Fingerprint } from 'lucide-react'

// import type { SubmitEvent } from 'react'

const Contact = () => {
  // const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
  // }
  const [state, handleSubmit] = useForm('mnpvnrry')
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset()
    }
  }, [state.succeeded])

  return (
    <section
      id='contact'
      className={[
        'px-6 py-24 bg-white duration-300 text-gray-950',
        'dark:bg-gray-950 dark:text-white transition-colors',
      ].join(' ')}
    >
      <div className='mx-auto max-w-7xl'>
        {/* Contact Header */}
        <div className='mx-auto max-w-2xl text-center'>
          <span className='text-sm font-semibold tracking-[.4em] text-lime-500'>
            GET IN TOUCH
          </span>
          <h2
            className={[
              'mt-4 text-3xl leading-tight md:text-5xl',
              'text-gray-950 font-bold dark:text-white',
            ].join(' ')}
          >
            Let's Work <span className='text-lime-400'>Together</span>
          </h2>
          <p className='mt-6 leading-8 text-gray-500 dark:text-gray-400'>
            Have a project in mind? Let's discuss how we can bring your ideas to
            life and create something amazing.
          </p>
        </div>
        {/* Contact Content */}
        <div className='mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start'>
          {/* Left Side - Contact Info */}
          <div className='space-y-8'>
            {/* Introduction */}
            <div className='space-y-4'>
              <span className='text-sm font-semibold tracking-[0.3em] text-lime-500'>
                LET'S CONNECT
              </span>
              <h3 className='text-2xl font-bold md:text-3xl text-gray-950 dark:text-white'>
                Let's Talk About Your Next Project
              </h3>
              <p className='max-w-lg leading-8 text-gray-600 dark:text-gray-400'>
                Have an idea? We would love to hear about it. Let's work
                together and turn your vision into reality.
              </p>
            </div>
            {/* Services List */}
            <div className='space-y-6'>
              {/* Creative Design */}
              <div className='flex items-center mt-18 gap-4'>
                <div
                  className={[
                    'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border',
                    'bg-lime-400/10 text-lime-500 dark:text-lime-400 border-lime-400/20',
                  ].join(' ')}
                >
                  <Monitor size={23} />
                </div>
                <div>
                  <h4 className='font-semibold text-gray-950 dark:text-white'>
                    Creative Design
                  </h4>
                  <p className='mt-1 text-sm text-gray-500 dark:text-gray-400'>
                    Unique and modern digital experiences.
                  </p>
                </div>
              </div>
              {/* Modern Development */}
              <div className='flex items-center gap-4'>
                <div
                  className={[
                    'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border',
                    'bg-lime-400/10 text-lime-500 dark:text-lime-400 border-lime-400/20',
                  ].join(' ')}
                >
                  <Code2 size={23} />
                </div>
                <div>
                  <h4 className='font-semibold text-gray-950 dark:text-white'>
                    Modern Development
                  </h4>
                  <p className='mt-1 text-sm text-gray-500 dark:text-gray-400'>
                    Fast and responsive websites.
                  </p>
                </div>
              </div>
              {/* Brand Identity */}
              <div className='flex items-center gap-4'>
                <div
                  className={[
                    'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border',
                    'bg-lime-400/10 text-lime-500 dark:text-lime-400 border-lime-400/20',
                  ].join(' ')}
                >
                  <Fingerprint size={23} />
                </div>
                <div>
                  <h4 className='font-semibold text-gray-950 dark:text-white'>
                    Brand Identity
                  </h4>
                  <p className='mt-1 text-sm text-gray-500 dark:text-gray-400'>
                    Memorable and unique visual identities.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Right Side - Contact Form */}
          <div>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className={[
                'space-y-5 rounded-2xl border p-6 md:p-8 dark:bg-gray-900',
                'border-gray-200 dark:border-gray-800 bg-gray-50',
              ].join(' ')}
            >
              {/* Name */}
              <div>
                <label
                  htmlFor='name'
                  className='mb-2 block text-sm font-medium'
                >
                  Your Name
                </label>
                <input
                  id='name'
                  name='name'
                  type='text'
                  required
                  minLength={2}
                  placeholder='Enter your name...'
                  className={[
                    'w-full rounded-xl border px-4 py-3 outline-none bg-white dark:bg-gray-950',
                    'border-gray-200 dark:border-gray-800 text-gray-950 dark:text-white',
                    'focus:border-lime-400 transition-colors duration-300 placeholder:text-gray-400',
                  ].join(' ')}
                />
              </div>
              {/* Email */}
              <div>
                <label
                  htmlFor='email'
                  className='mb-2 block text-sm font-medium'
                >
                  Email
                </label>
                <input
                  id='email'
                  name='email'
                  type='email'
                  required
                  autoComplete='email'
                  placeholder='Enter your email...'
                  className={[
                    'w-full rounded-xl border px-4 py-3 outline-none bg-white dark:bg-gray-950',
                    'border-gray-200 dark:border-gray-800 text-gray-950 dark:text-white',
                    'focus:border-lime-400 transition-colors duration-300 placeholder:text-gray-400',
                  ].join(' ')}
                />
              </div>
              {/* Subject */}
              <div>
                <label
                  htmlFor='subject'
                  className='mb-2 block text-sm font-medium'
                >
                  Subject
                </label>
                <input
                  id='subject'
                  name='subject'
                  autoComplete='name'
                  type='text'
                  required
                  minLength={3}
                  placeholder='What is your project about?'
                  className={[
                    'w-full rounded-xl border px-4 py-3 outline-none bg-white dark:bg-gray-950',
                    'border-gray-200 dark:border-gray-800 text-gray-950 dark:text-white',
                    'focus:border-lime-400 transition-colors duration-300 placeholder:text-gray-400',
                  ].join(' ')}
                />
              </div>
              {/* Message */}
              <div>
                <label
                  htmlFor='message'
                  className='mb-2 block text-sm font-medium'
                >
                  Your Message
                </label>
                <textarea
                  id='message'
                  name='message'
                  required
                  rows={5}
                  minLength={10}
                  placeholder='Tell us about your project...'
                  className={[
                    'w-full resize-none rounded-xl border px-4 py-3  outline-none dark:bg-gray-950',
                    'border-gray-200 dark:border-gray-800 bg-white duration-300 dark:text-white',
                    'focus:border-lime-400 transition-colors text-gray-950 placeholder:text-gray-400',
                  ].join(' ')}
                />
              </div>
              {/* Submit Button */}
              <button
                disabled={state.submitting}
                type='submit'
                className={[
                  'w-full rounded-xl bg-lime-400 px-6 py-3 hover:bg-lime-300',
                  'font-semibold text-gray-950 transition-colors duration-300',
                  'disabled:cursor-not-allowed disabled:opacity-50',
                ].join(' ')}
              >
                {state.submitting ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
            {state.succeeded && (
              <p
                role='status'
                aria-live='polite'
                className='mt-4 text-sm font-medium text-center text-green-600'
              >
                {' '}
                Your message has been sent successfully!
              </p>
            )}
            <div role='alert'>
              <ValidationError
                errors={state.errors}
                className='mt-4 text-sm font-medium text-center text-red-600'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
