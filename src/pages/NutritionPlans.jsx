import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import { useTranslation } from 'react-i18next'

export default function NutritionPlans() {
  const [user, setUser] = useState(null)
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'))
  const [openIndex, setOpenIndex] = useState(0)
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
          'relative overflow-hidden h-screen flex items-center justify-center text-center '
        }
      >
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/84S4V.mp4" type="video/mp4" />
          {t('services.video.notSupported')}
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 px-6 max-w-4xl">
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h1 className="text-4xl font-extrabold leading-tight text-white whitespace-nowrap">
              {t('wellnessServices.nutritionPlans.title')}
            </h1>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="mt-6 text-xl text-white/80 max-w-3xl mx-auto whitespace-nowrap">
              {t('wellnessServices.nutritionPlans.description')}
            </p>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="mt-8 flex gap-4 justify-center">
              <a 
                href="/contact" 
                className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
                style={{ backgroundColor: '#0A5950' }}
              >
                {t('nutritionPlansPage.showcase.bookConsultation')}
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
              'Design thinking & user-centered design',
              'Wireframing and prototyping in Figma',
              'Visual design: typography, color, layout',
              'Interaction design & microinteractions',
              'Usability testing and research synthesis',
              'Accessibility and inclusive design (WCAG)',
            ].map((item, idx) => (
              <ScrollAnimation key={item} animation="fade-in" stagger={`scroll-stagger-${(idx % 6) + 1}`}>
                <div className={isDark ? 'p-6 bg-black rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300' : 'p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300'}>
                  <div className="flex items-start">
                    <span className="mr-4 mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ backgroundColor: '#0A5950' }}>
                      {/* check icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <p className={isDark ? 'text-white text-lg leading-relaxed' : 'text-black text-lg leading-relaxed'}>{item}</p>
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
                title: 'Module 1: UX Foundations',
                lessons: ['User-centered design & design thinking', 'UX research methods', 'Heuristic evaluation']
              },
              {
                title: 'Module 2: UI Design Basics',
                lessons: ['Typography, color, and layout', 'Design systems & components', 'Responsive design']
              },
              {
                title: 'Module 3: Wireframing & Prototyping',
                lessons: ['User flows & IA', 'Low- to high-fidelity wireframes', 'Interactive prototypes (Figma)']
              },
              {
                title: 'Module 4: Research & Usability Testing',
                lessons: ['Personas & JTBD', 'Usability testing & metrics', 'Research synthesis & insights']
              },
              {
                title: 'Module 5: Interaction Design & Accessibility',
                lessons: ['Microinteractions & motion', 'Accessibility (WCAG) essentials', 'States, feedback, and affordances']
              },
              {
                title: 'Module 6: Handoff & Portfolio',
                lessons: ['Design documentation & specs', 'Developer handoff', 'Case studies & portfolio building']
              }
            ].map((module, index) => (
              <ScrollAnimation key={module.title} animation="fade-in" stagger={`scroll-stagger-${(index % 5) + 2}`}>
                <div className={`${isDark ? 'bg-black border-white' : 'bg-white border-black'} rounded-xl border-2 shadow-sm transition-all duration-300 hover:shadow-lg`}>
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
              </ScrollAnimation>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="#cta" className="inline-block px-6 py-3 font-bold rounded-lg text-white shadow-lg hover:shadow-xl transition-all duration-300" style={{ backgroundColor: '#0A5950' }}>Explore Programs</a>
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
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#0A5950' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Nutrition Tracking', items: ['MyFitnessPal', 'Cronometer', 'Lose It!'] },
              { title: 'Wearables & Devices', items: ['Apple Watch', 'Fitbit', 'Garmin'] },
              { title: 'Coaching & Planning', items: ['Trainerize', 'TrueCoach', 'Google Sheets'] },
              { title: 'Communication & Support', items: ['WhatsApp', 'Google Meet', 'Email Updates'] },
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
      {/* Testimonials */}
      <section className={isDark ? 'py-20 bg-black text-white transition-colors duration-500' : 'py-20 bg-white text-black transition-colors duration-500'}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className={`text-4xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>{t('nutritionPlansPage.testimonials.title')}</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className={`text-xl ${isDark ? 'text-white' : 'text-black'} max-w-2xl mx-auto`}>{t('nutritionPlansPage.testimonials.subtitle')}</p>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">SP</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('nutritionPlansPage.testimonials.client1.name')}</h3>
                    <p className={`${isDark ? 'text-white' : 'text-black'} text-sm`}>{t('nutritionPlansPage.testimonials.client1.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white' : 'text-black'} leading-relaxed`}>
                  {t('nutritionPlansPage.testimonials.client1.content')}
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-4">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">RK</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('nutritionPlansPage.testimonials.client2.name')}</h3>
                    <p className={`${isDark ? 'text-white' : 'text-black'} text-sm`}>{t('nutritionPlansPage.testimonials.client2.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white' : 'text-black'} leading-relaxed`}>
                  {t('nutritionPlansPage.testimonials.client2.content')}
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-5">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">MA</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('nutritionPlansPage.testimonials.client3.name')}</h3>
                    <p className={`${isDark ? 'text-white' : 'text-black'} text-sm`}>{t('nutritionPlansPage.testimonials.client3.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white' : 'text-black'} leading-relaxed`}>
                  {t('nutritionPlansPage.testimonials.client3.content')}
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-6">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: '#0A5950' }}>
                    <span className="text-white font-bold text-lg">DL</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('nutritionPlansPage.testimonials.client4.name')}</h3>
                    <p className={`${isDark ? 'text-white' : 'text-black'} text-sm`}>{t('nutritionPlansPage.testimonials.client4.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white' : 'text-black'} leading-relaxed`}>
                  {t('nutritionPlansPage.testimonials.client4.content')}
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      

      {/* CTA */}
      <section className={isDark ? 'relative py-24 bg-black' : 'relative py-24 bg-white'}>
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url('/images/CTAc.jpg')` }}></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">{t('nutritionPlansPage.cta.title')}</h2>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">{t('nutritionPlansPage.cta.description')}</p>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button 
                onClick={() => navigate('/contact')} 
                className="btn-animate-strong inline-flex items-center justify-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
                style={{ backgroundColor: '#0A5950' }}
              >
                {t('nutritionPlansPage.cta.consultationButton')}
              </button>
              <button 
                onClick={() => navigate('/services')} 
                className="btn-animate-strong inline-flex items-center justify-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 bg-white border-2 shadow-lg hover:shadow-xl"
                style={{ color: '#0A5950', borderColor: '#0A5950' }}
                onMouseEnter={(e) => { e.target.style.backgroundColor = '#0A5950'; e.target.style.color = 'white'; }}
                onMouseLeave={(e) => { e.target.style.backgroundColor = 'white'; e.target.style.color = '#0A5950'; }}
              >
                {t('nutritionPlansPage.cta.servicesButton')}
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <Footer />
    </div>
  )
}
