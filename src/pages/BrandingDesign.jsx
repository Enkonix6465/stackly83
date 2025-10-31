import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import FAQ from '../components/FAQ'

export default function HolisticHealing() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [isDark, setIsDark] = useState(false)
  const [openIndex, setOpenIndex] = useState(0)
  const [openModuleIndex, setOpenModuleIndex] = useState(-1)

  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains('dark'))
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])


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

  if (!user) {
    return null
  }

  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white transition-colors">
      <Navbar user={user} />


      {/*1 Showcase */}
<section
  id="showcase"
  className="relative overflow-hidden h-screen flex items-center justify-center text-center"
>
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
  <source src="/83S3V.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (darken video for readability) */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative z-10 px-6 max-w-4xl">
    
    <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
      <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white whitespace-nowrap">
       {t('holisticHealing.showcase.title')}
      </h1>
    </ScrollAnimation>
    
    <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
      <p className="mt-6 text-base md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed whitespace-nowrap">
        {t('holisticHealing.showcase.subtitle')}
      </p>
    </ScrollAnimation>
    
    <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
      <div className="mt-6 flex gap-4 justify-center">
        <a href="/contact" className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#0A5950' }}>
          {t('holisticHealing.showcase.connectButton')}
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
              'HTML5, CSS3, JavaScript fundamentals',
              'Front-end frameworks: React / Bootstrap / Tailwind',
              'Back-end with Node.js & Express.js',
              'Databases: MongoDB / MySQL',
              'API integration & RESTful services',
              'Website deployment & hosting (Netlify, Vercel, Render, etc.)',
            ].map((item, idx) => (
              <ScrollAnimation key={idx} animation="fade-in" stagger={`scroll-stagger-${(idx % 6) + 1}`}>
                <div className={
                  isDark
                    ? 'rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300'
                    : 'rounded-xl border border-gray-200 bg-white p-6 shadow-lg hover:shadow-xl transition-shadow duration-300'
                }>
                  <div className="flex items-start gap-4">
                    <div
                      className="mt-1 flex h-10 w-10 items-center justify-center rounded-md text-white"
                      style={{ backgroundColor: '#0A5950' }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <div>
                      <h3 className={isDark ? 'text-lg font-semibold text-white' : 'text-lg font-semibold text-gray-900'}>{item}</h3>
                    </div>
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
                title: 'Introduction to Web Development – Web basics, workflow, tools',
                lessons: ['Web fundamentals', 'Developer workflow', 'Essential tools']
              },
              {
                title: 'Front-End Development – HTML, CSS, JavaScript, responsive design',
                lessons: ['HTML & semantic structure', 'Modern CSS & responsive layouts', 'JavaScript essentials']
              },
              {
                title: 'Advanced Front-End – React basics, routing, component structure',
                lessons: ['React components & state', 'Routing fundamentals', 'Project structure & patterns']
              },
              {
                title: 'Back-End Development – Node.js, Express.js, API building',
                lessons: ['Node.js runtime basics', 'Express.js routing & middleware', 'Designing REST APIs']
              },
              {
                title: 'Database Management – MongoDB or MySQL integration',
                lessons: ['Data modeling', 'CRUD operations', 'Connecting Node.js to MongoDB/MySQL']
              },
              {
                title: 'Capstone Project – Build & deploy a full-stack web app',
                lessons: ['Plan and build a full-stack app', 'Integrate front-end, API, and DB', 'Deploy to Netlify/Vercel/Render']
              }
            ].map((module, index) => (
              <div key={module.title} className={`${isDark ? 'bg-black border-white' : 'bg-white border-black'} rounded-xl border-2 shadow-sm transition-all duration-300 hover:shadow-lg`}>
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
                  <div className={`px-6 pb-6 border-t ${isDark ? 'border-white' : 'border-black'}`}>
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
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section id="tools-tech" className="relative overflow-hidden py-24">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/EHimg18.jpg)" }}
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
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#4CAF50' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Languages', items: ['HTML', 'CSS', 'JavaScript'] },
              { title: 'Libraries/Frameworks', items: ['React', 'Node.js', 'Express', 'Bootstrap'] },
              { title: 'Databases', items: ['MongoDB', 'MySQL'] },
              { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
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
      <section className={isDark ? 'py-20 bg-gray-900 text-white transition-colors duration-500' : 'py-20 bg-white text-gray-900 transition-colors duration-500'}>
    <div className="mx-auto max-w-7xl px-4">
      {/* Heading */}
          <div className="text-center mb-16">
      <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className={`${isDark ? 'text-4xl font-extrabold text-white mb-4' : 'text-4xl font-extrabold text-gray-900 mb-4'}`}>{t('holisticHealing.testimonials.title')}</h2>
      </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className={`${isDark ? 'text-base text-gray-300 max-w-2xl mx-auto whitespace-nowrap' : 'text-base text-gray-600 max-w-2xl mx-auto whitespace-nowrap'}`}>{t('holisticHealing.testimonials.subtitle')}</p>
            </ScrollAnimation>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
              <div className={`${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">EM</span>
            </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}`}>
                      {t('holisticHealing.testimonials.clients.client1.name')}
            </h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                      {t('holisticHealing.testimonials.clients.client1.role')}
                    </p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  "{t('holisticHealing.testimonials.clients.client1.content')}"
            </p>
          </div>
        </ScrollAnimation>

            {/* Testimonial 2 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-4">
              <div className={`${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">JS</span>
            </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}`}>
                      {t('holisticHealing.testimonials.clients.client2.name')}
            </h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                      {t('holisticHealing.testimonials.clients.client2.role')}
                    </p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  "{t('holisticHealing.testimonials.clients.client2.content')}"
            </p>
          </div>
        </ScrollAnimation>

            {/* Testimonial 3 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-5">
              <div className={`${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">RK</span>
            </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}`}>
                      {t('holisticHealing.testimonials.clients.client3.name')}
            </h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                      {t('holisticHealing.testimonials.clients.client3.role')}
                    </p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  "{t('holisticHealing.testimonials.clients.client3.content')}"
            </p>
          </div>
        </ScrollAnimation>

            {/* Testimonial 4 */}
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-6">
              <div className={`${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">LT</span>
            </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}`}>
                      {t('holisticHealing.testimonials.clients.client4.name')}
            </h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                      {t('holisticHealing.testimonials.clients.client4.role')}
                    </p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  "{t('holisticHealing.testimonials.clients.client4.content')}"
            </p>
          </div>
        </ScrollAnimation>
      </div>
    </div>
</section>

 
 

      

      {/* Call to Action */}
      <section className={isDark ? 'relative py-24 bg-gray-900' : 'relative py-24 bg-white'}>
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url('/images/CTAc.jpg')` }}></div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Heading */}
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight whitespace-nowrap">{t('holisticHealing.cta.title')}</h2>
          </ScrollAnimation>

          {/* Subtext */}
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="text-base md:text-lg text-white max-w-2xl mx-auto mb-10 whitespace-nowrap">{t('holisticHealing.cta.subtitle')}</p>
          </ScrollAnimation>

          {/* Buttons */}
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button onClick={() => navigate('/contact')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#0A5950' }}>
                {t('holisticHealing.cta.startProjectButton')}
              </button>
              <button onClick={() => navigate('/services')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 bg-white border-2 shadow-lg hover:shadow-xl whitespace-nowrap" style={{ color: '#0A5950', borderColor: '#0A5950' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#0A5950'; e.currentTarget.style.color = '#ffffff'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#0A5950'; }}>
                {t('holisticHealing.cta.viewServicesButton')}
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
      <Footer />
    </div>
  )
}
