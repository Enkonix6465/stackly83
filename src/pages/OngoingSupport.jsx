import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import FAQ from '../components/FAQ'
import { useTranslation } from 'react-i18next'

export default function OngoingSupport() {
  const [user, setUser] = useState(null)
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'))
  const [openIndex, setOpenIndex] = useState(0)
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
    <div className={isDark ? 'bg-gray-900 text-white transition-colors' : 'bg-white text-black transition-colors'}>
      <Navbar user={user} />

      {/* Showcase */}
      <section
        id="showcase"
        className={
          'relative overflow-hidden h-screen flex items-center justify-center text-center ' +
          (isDark ? '' : '')
        }
      >
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/84S6V.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 px-6 max-w-4xl">
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white whitespace-nowrap">
              {t('wellnessEvents.showcase.title')}
            </h1>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="mt-6 text-base md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed whitespace-nowrap">
              {t('wellnessEvents.showcase.subtitle')}
            </p>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="mt-6 flex gap-4 justify-center">
              <a href="/contact" className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#4CAF50' }}>
                {t('wellnessEvents.showcase.connectButton')}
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
              <h2 className={`text-3xl md:text-4xl font-extrabold leading-tight ${isDark ? 'text-white' : 'text-black'}`}>
                {t('wellnessEvents.whatYoullLearn.title')}
              </h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <div className="mt-3 flex justify-center">
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#4CAF50' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {t('wellnessEvents.whatYoullLearn.items', { returnObjects: true }).map((item, idx) => (
              <ScrollAnimation key={item} animation="fade-in" stagger={`scroll-stagger-${(idx % 6) + 3}`}>
                <div className={isDark ? 'p-6 bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700' : 'p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200'}>
                  <div className="flex items-start">
                    <span className="mr-4 mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-white flex-shrink-0" style={{ backgroundColor: '#4CAF50' }}>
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
                <span className="inline-block h-1 w-16 rounded-full" style={{ backgroundColor: '#4CAF50' }}></span>
              </div>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                title: 'Module 1: Introduction to Financial Planning',
                lessons: ['Understanding assets', 'Liabilities and obligations', 'Calculating net worth']
              },
              {
                title: 'Module 2: Investment Basics',
                lessons: ['Types of investments', 'How financial markets work', 'Risk vs return fundamentals']
              },
              {
                title: 'Module 3: Portfolio Management',
                lessons: ['Risk–return analysis', 'Asset allocation', 'Rebalancing strategies']
              },
              {
                title: 'Module 4: Advanced Investment Strategies',
                lessons: ['Mutual funds and ETFs', 'Derivatives overview', 'Active vs passive approaches']
              },
              {
                title: 'Module 5: Retirement & Tax Planning',
                lessons: ['Retirement accounts and strategies', 'Tax-efficient investing', 'Long-term wealth optimization']
              },
              {
                title: 'Module 6: Capstone Project',
                lessons: ['Create a personal financial plan', 'Design an investment portfolio', 'Present and review plan']
              }
            ].map((module, index) => (
              <ScrollAnimation key={module.title} animation="fade-in" stagger={`scroll-stagger-${(index % 5) + 2}`}>
                <div className={`${isDark ? 'bg-black border-white' : 'bg-white border-black'} rounded-xl border-2 shadow-sm transition-all duration-300 hover:shadow-lg`}>
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    className={`w-full text-left p-6 flex justify-between items-center ${isDark ? 'hover:bg-black' : 'hover:bg-white'} rounded-xl transition-colors duration-300`}
                  >
                    <h3 className={`text-lg font-semibold pr-6 ${isDark ? 'text-white' : 'text-black'}`}>{module.title}</h3>
                    <div className="flex-shrink-0">
                      {openIndex === index ? (
                        <span className={`text-2xl font-bold ${isDark ? 'text-white/60' : 'text-black/60'}`}>−</span>
                      ) : (
                        <span className={`text-2xl font-bold ${isDark ? 'text-white/60' : 'text-black/60'}`}>+</span>
                      )}
                    </div>
                  </button>
                  {openIndex === index && (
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
            <a href="#cta" className="inline-block px-6 py-3 font-bold rounded-lg text-white shadow-lg hover:shadow-xl transition-all duration-300" style={{ backgroundColor: '#4CAF50' }}>Explore Events</a>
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
              { title: 'Financial Tools', items: ['Excel for Financial Modeling', 'Google Sheets', 'Portfolio Trackers'] },
              { title: 'Investment Platforms', items: ['Zerodha', 'Groww (demo-based examples)'] },
              { title: 'Analysis Tools', items: ['Yahoo Finance', 'TradingView', 'Moneycontrol'] },
              { title: 'Concepts Covered', items: ['NPV', 'IRR', 'CAGR', 'SIP', 'Compounding Analysis'] },
            ].map((card, idx) => (
              <ScrollAnimation key={card.title} animation="fade-in" stagger={`scroll-stagger-${(idx % 5) + 2}`}>
                <div className="h-full p-6 rounded-xl border text-white backdrop-blur-sm bg-white/10 border-white/30 hover:border-[#4CAF50] transition-colors">
                  <h3 className="text-lg font-semibold mb-3">{card.title}</h3>
                  <div className="h-1 w-10 rounded-full mb-4" style={{ backgroundColor: '#4CAF50' }}></div>
                  <ul className="space-y-2 text-sm text-white/90">
                    {card.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#4CAF50' }}></span>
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
      <section className={isDark ? 'py-20 bg-gray-900 text-white transition-colors duration-500' : 'py-20 bg-white text-gray-900 transition-colors duration-500'}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className={`${isDark ? 'text-4xl font-extrabold text-white mb-4' : 'text-4xl font-extrabold text-gray-900 mb-4'}`}>{t('wellnessEvents.testimonials.title')}</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className={`${isDark ? 'text-base text-gray-300 max-w-2xl mx-auto whitespace-nowrap' : 'text-base text-gray-600 max-w-2xl mx-auto whitespace-nowrap'}`}>{t('wellnessEvents.testimonials.subtitle')}</p>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.values(t('wellnessEvents.testimonials.participants', { returnObjects: true })).map((participant, index) => (
              <ScrollAnimation key={participant.name} animation="fade-in" stagger={`scroll-stagger-${index + 3}`}>
                <div className={`${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">{participant.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className={`${isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}`}>{participant.name}</h3>
                      <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{participant.role}</p>
                    </div>
                  </div>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                    "{participant.content}"
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={isDark ? 'relative py-24 bg-gray-900' : 'relative py-24 bg-white'}>
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url('/images/CTAc.jpg')` }}></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight whitespace-nowrap">{t('wellnessEvents.cta.title')}</h2>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="text-base md:text-lg text-white max-w-2xl mx-auto mb-10 whitespace-nowrap">{t('wellnessEvents.cta.subtitle')}</p>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button onClick={() => navigate('/contact')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#4CAF50' }}>
                {t('wellnessEvents.cta.startProjectButton')}
              </button>
              <button onClick={() => navigate('/services')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 bg-white text-green-600 border-2 border-green-500 hover:bg-green-500 hover:text-white shadow-lg hover:shadow-xl whitespace-nowrap">
                {t('wellnessEvents.cta.viewServicesButton')}
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <Footer />
    </div>
  )
}
