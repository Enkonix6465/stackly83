import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import FAQ from '../components/FAQ'
import { useTranslation } from 'react-i18next'

export default function SpaTherapies() {
  const [user, setUser] = useState(null)
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'))
  const [openIndex, setOpenIndex] = useState(0) // First FAQ opens by default
  const [openModuleIndex, setOpenModuleIndex] = useState(-1)
  const navigate = useNavigate()
  const { t } = useTranslation()

  useEffect(() => {
    const checkAuth = async () => {
      if (isAuthenticated()) {
        const currentUser = getCurrentUser()
        setUser(currentUser)
      } else {
        navigate('/login')
      }
    }
    checkAuth()
  }, [navigate])

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'))
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  if (!user) {
    return null
  }

  return (
    <div className={isDark ? 'bg-black text-white transition-colors' : 'bg-white text-black transition-colors'}>
      <Navbar user={user} />

      {/* Showcase */}
      <section
        id="showcase"
        className={
          'relative overflow-hidden h-screen flex items-center justify-center text-center ' +
          (isDark ? '' : '')
        }
      >
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/83S2V.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay removed */}

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl">
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white whitespace-nowrap">
              {t('spaTherapies.showcase.title')}
            </h1>
          </ScrollAnimation>
          
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="mt-6 text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed whitespace-nowrap">
              {t('spaTherapies.showcase.subtitle')}
            </p>
          </ScrollAnimation>
          
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="mt-6 flex gap-4 justify-center">
              <a href="/contact" className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#0A5950' }}>
                {t('spaTherapies.showcase.connectButton')}
              </a>
            </div>
          </ScrollAnimation>
        </div>
      </section>
      
      {/* What You'll Learn */}
      <section className={isDark ? 'py-20 bg-black text-white' : 'py-20 bg-white text-black'}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-14">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">What You’ll Learn</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <div className="mt-3 flex justify-center">
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#0A5950' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              'React fundamentals (JSX, Components, Props, State)',
              'Lifecycle methods and Hooks',
              'React Router for navigation',
              'State management using Redux',
              'Integration of APIs and async actions (Redux Thunk)',
              'Building and deploying full-stack React apps',
            ].map((item, idx) => (
              <ScrollAnimation key={item} animation="fade-in" stagger={`scroll-stagger-${(idx % 5) + 2}`}>
                <div className={
                  isDark
                    ? 'flex items-start gap-4 p-6 bg-black rounded-2xl shadow-lg border border-white/40 hover:border-[#0A5950] transition-colors'
                    : 'flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg border border-black/40 hover:border-[#0A5950] transition-colors'
                }>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-lg font-bold">{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{item}</h3>
                    <div className="mt-2 h-1 w-10 rounded-full" style={{ backgroundColor: '#0A5950' }}></div>
                    <p className={isDark ? 'mt-3 text-sm text-white/80' : 'mt-3 text-sm text-black/70'}>
                      Learn through guided practice, client-ready workflows, and real spa scenarios.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      

      {/* Course Curriculum / Modules */}
      <section className={isDark ? 'py-20 bg-black text-white' : 'py-20 bg-white text-black'}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-14">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Course Curriculum / Modules</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <div className="mt-3 flex justify-center">
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#0A5950' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                title: 'Module 1: React Fundamentals',
                lessons: ['JSX and rendering', 'Components, props, and state', 'Event handling and forms']
              },
              {
                title: 'Module 2: Lifecycle & Hooks',
                lessons: ['useState and useEffect', 'Derived state and memoization (useMemo)', 'Reusable logic with custom hooks']
              },
              {
                title: 'Module 3: Routing with React Router',
                lessons: ['Routes and navigation', 'URL params and nested routes', 'Protected routes and lazy loading']
              },
              {
                title: 'Module 4: Redux State Management',
                lessons: ['Store, actions, and reducers', 'Redux Toolkit slices', 'Selectors and normalization']
              },
              {
                title: 'Module 5: Async Flows with Redux Thunk',
                lessons: ['Async actions and thunks', 'API integration and error handling', 'Loading states and retries']
              },
              {
                title: 'Module 6: Build, Test, and Deploy',
                lessons: ['Project structure and conventions', 'Env configs and testing basics', 'Build optimization and deployment']
              }
            ].map((module, index) => (
              <ScrollAnimation key={module.title} animation="fade-in" stagger={`scroll-stagger-${(index % 5) + 2}`}>
                <div className={`${isDark ? 'bg-black border-white/40' : 'bg-white border-black/40'} rounded-xl border-2 shadow-sm transition-all duration-300 hover:shadow-lg`}>
                  <button
                    onClick={() => setOpenModuleIndex(openModuleIndex === index ? -1 : index)}
                    className={`w-full text-left p-6 flex justify-between items-center ${isDark ? 'hover:bg-black' : 'hover:bg-white'} rounded-xl transition-colors duration-300`}
                  >
                    <h3 className={`text-lg font-semibold pr-6 ${isDark ? 'text-white' : 'text-black'}`}>{module.title}</h3>
                    <div className="flex-shrink-0">
                      {openModuleIndex === index ? (
                        <span className={`text-2xl font-bold ${isDark ? 'text-white/60' : 'text-black/60'}`}>−</span>
                      ) : (
                        <span className={`text-2xl font-bold ${isDark ? 'text-white/60' : 'text-black/60'}`}>+</span>
                      )}
                    </div>
                  </button>
                  {openModuleIndex === index && (
                    <div className={`px-6 pb-6 border-t ${isDark ? 'border-white/40' : 'border-black/40'}`}>
                      <div className="pt-4 animate-in fade-in duration-300">
                        <ul className="list-disc pl-6 space-y-2">
                          {module.lessons.map((lesson) => (
                            <li key={lesson} className={isDark ? 'text-white/80' : 'text-black/80'}>{lesson}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollAnimation>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="#cta" className="inline-block px-6 py-3 font-bold rounded-lg text-white shadow-lg hover:shadow-xl transition-all duration-300" style={{ backgroundColor: '#0A5950' }}>Start Your Spa Journey</a>
          </div>
        </div>
      </section>

      
      {/* Tools & Technologies */}
      <section id="tools-tech" className="relative overflow-hidden py-24">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/83Simg.jpg)" }}
        ></div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-4">
          {/* Header */}
          <div className="text-center mb-14">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-white">Tools & Technologies</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <div className="mt-3 flex justify-center">
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#0A5950' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Languages', items: ['JavaScript (ES6+)', 'JSX'] },
              { title: 'Libraries', items: ['React', 'Redux', 'Redux Toolkit'] },
              { title: 'Tools', items: ['Vite / Create React App', 'Node.js', 'NPM'] },
              { title: 'Additional', items: ['React Router', 'Axios', 'Firebase or REST APIs'] },
            ].map((card, idx) => (
              <ScrollAnimation key={card.title} animation="fade-in" stagger={`scroll-stagger-${(idx % 5) + 2}`}>
                <div className="h-full p-6 rounded-xl border text-white backdrop-blur-sm bg-white/10 border-white/30 hover:border-[#0A5950] transition-colors">
                  <h3 className="text-lg font-semibold mb-3">{card.title}</h3>
                  <div className="h-1 w-10 rounded-full mb-4" style={{ backgroundColor: '#0A5950' }}></div>
                  <ul className="space-y-2 text-sm text-white/90">
                    {card.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#0A5950' }}></span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={isDark ? 'py-20 bg-black text-white transition-colors duration-500' : 'py-20 bg-white text-black transition-colors duration-500'}>
        <div className="mx-auto max-w-7xl px-4">
          {/* Heading */}
          <div className="text-center mb-16">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className={`${isDark ? 'text-4xl font-extrabold text-white mb-4' : 'text-4xl font-extrabold text-black mb-4'}`}>{t('spaTherapies.testimonials.title')}</h2>
            </ScrollAnimation>
            
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className={`${isDark ? 'text-base text-white/70 max-w-2xl mx-auto whitespace-nowrap' : 'text-base text-black/70 max-w-2xl mx-auto whitespace-nowrap'}`}>{t('spaTherapies.testimonials.subtitle')}</p>
            </ScrollAnimation>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
              <div className={`${isDark ? 'bg-black border border-white/20' : 'bg-white border border-black/10'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">SM</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>Sarah M.</h3>
                    <p className={`${isDark ? 'text-white/60' : 'text-black/70'} text-sm`}>Frontend Developer</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/70' : 'text-black/80'} leading-relaxed`}>
                  "This course finally made Hooks and Redux Toolkit click for me. The hands-on API work with thunks mirrors real production flows."
                </p>
              </div>
            </ScrollAnimation>

            {/* Testimonial 2 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-4">
              <div className={`${isDark ? 'bg-black border border-white/20' : 'bg-white border border-black/10'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">JL</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>Jason L.</h3>
                    <p className={`${isDark ? 'text-white/60' : 'text-black/70'} text-sm`}>Full‑Stack Engineer</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/70' : 'text-black/80'} leading-relaxed`}>
                  "Clear path from React fundamentals to routing, state, and deployment. I shipped a full-stack app the same week."
                </p>
              </div>
            </ScrollAnimation>

            {/* Testimonial 3 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-5">
              <div className={`${isDark ? 'bg-black border border-white/20' : 'bg-white border border-black/10'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">MR</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>Maya R.</h3>
                    <p className={`${isDark ? 'text-white/60' : 'text-black/70'} text-sm`}>React Intern</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/70' : 'text-black/80'} leading-relaxed`}>
                  "Loved the project-based lessons. The Router and protected routes section was super practical for my internship."
                </p>
              </div>
            </ScrollAnimation>

            {/* Testimonial 4 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-6">
              <div className={`${isDark ? 'bg-black border border-white/20' : 'bg-white border border-black/10'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">AW</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>Alex W.</h3>
                    <p className={`${isDark ? 'text-white/60' : 'text-black/70'} text-sm`}>Product Engineer</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/70' : 'text-black/80'} leading-relaxed`}>
                  "Redux Toolkit patterns, selectors, and API integration were taught the way teams actually build apps."
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      
      
      {/* Call to Action */}
      <section className={isDark ? 'relative py-24 bg-black' : 'relative py-24 bg-white'}>
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url('/images/CTAc.jpg')` }}></div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Heading */}
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight whitespace-nowrap">Kickstart Your React & Redux Journey</h2>
          </ScrollAnimation>

          {/* Subtext */}
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="text-base md:text-lg text-white max-w-2xl mx-auto mb-10 whitespace-nowrap">Learn modern React, master Redux Toolkit, and ship production‑ready apps.</p>
          </ScrollAnimation>

          {/* Buttons */}
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button onClick={() => navigate('/contact')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#0A5950' }}>
                Enroll Now
              </button>
              <button onClick={() => navigate('/services')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 bg-white border-2 shadow-lg hover:shadow-xl whitespace-nowrap" style={{ color: '#0A5950', borderColor: '#0A5950' }}>
                View Curriculum
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <Footer />
    </div>
  )
}
