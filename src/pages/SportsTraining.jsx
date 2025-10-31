import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import { useTranslation } from 'react-i18next'

export default function SportsTraining() {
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
          'relative overflow-hidden h-screen flex items-center justify-center text-center ' +
          (isDark ? '' : '')
        }
      >
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/83S1V.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 px-6 max-w-4xl">
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-white whitespace-nowrap">
              {t('sportsTraining.showcase.title')}
            </h1>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="mt-6 text-base md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed whitespace-nowrap">
              {t('sportsTraining.showcase.subtitle')}
            </p>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="mt-6 flex gap-4 justify-center">
              <a href="/contact" className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#0A5950' }}>
                {t('sportsTraining.showcase.startButton')}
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
              'Python for Data Analysis',
              'Machine Learning Algorithms (Supervised & Unsupervised)',
              'Data Visualization (Matplotlib, Seaborn, Power BI)',
              'Deep Learning Basics (Neural Networks, TensorFlow)',
              'Real-time Projects and Case Studies',
              'Data Preprocessing and Feature Engineering',
            ].map((item, idx) => (
              <ScrollAnimation key={item} animation="fade-in" stagger={`scroll-stagger-${(idx % 5) + 2}`}>
                <div className={
                  isDark
                    ? 'flex items-start gap-4 p-6 bg-black rounded-2xl shadow-lg border border-white hover:border-[#0A5950] transition-colors'
                    : 'flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg border border-black hover:border-[#0A5950] transition-colors'
                }>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0" style={{ backgroundColor: '#0A5950' }}>
                    {/* simple icon bullet */}
                    <span className="text-lg font-bold">{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{item}</h3>
                    <div className="mt-2 h-1 w-10 rounded-full" style={{ backgroundColor: '#0A5950' }}></div>
                    <p className={isDark ? 'mt-3 text-sm text-white/80' : 'mt-3 text-sm text-black/70'}>
                      {/* brief supportive copy to match template spacing */}
                      Learn the core concepts with hands-on guidance and practical application.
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
                title: 'Module 1: Python & Data Fundamentals',
                lessons: ['Python basics, Jupyter & Git', 'NumPy and Pandas', 'Data types, I/O & EDA']
              },
              {
                title: 'Module 2: Statistics & Probability',
                lessons: ['Descriptive & inferential statistics', 'Probability & distributions', 'Hypothesis testing & A/B']
              },
              {
                title: 'Module 3: Data Wrangling & Visualization',
                lessons: ['Data cleaning & preprocessing', 'Feature engineering', 'Matplotlib, Seaborn, Power BI']
              },
              {
                title: 'Module 4: Machine Learning',
                lessons: ['Regression & classification', 'Model evaluation & CV', 'Clustering & dimensionality reduction']
              },
              {
                title: 'Module 5: Deep Learning',
                lessons: ['Neural networks fundamentals', 'CNNs & RNNs basics', 'TensorFlow/Keras workflows']
              },
              {
                title: 'Module 6: MLOps & Deployment',
                lessons: ['Experiment tracking & versioning', 'Serving with FastAPI', 'Deploy to cloud & monitoring']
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
            <a href="#cta" className="inline-block px-6 py-3 font-bold rounded-lg text-white shadow-lg hover:shadow-xl transition-all duration-300" style={{ backgroundColor: '#0A5950' }}>Start Your Training</a>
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
        {/* Black Overlay */}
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
              { title: 'Languages', items: ['Python', 'R'] },
              { title: 'Tools', items: ['Jupyter Notebook', 'Google Colab', 'TensorFlow', 'Scikit-learn'] },
              { title: 'Databases', items: ['MySQL', 'MongoDB'] },
              { title: 'Visualization', items: ['Tableau', 'Power BI'] },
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
              <h2 className={`${isDark ? 'text-4xl font-extrabold text-white mb-4' : 'text-4xl font-extrabold text-gray-900 mb-4'}`}>{t('sportsTraining.testimonials.title')}</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className={`${isDark ? 'text-base text-gray-300 max-w-2xl mx-auto whitespace-nowrap' : 'text-base text-gray-600 max-w-2xl mx-auto whitespace-nowrap'}`}>{t('sportsTraining.testimonials.subtitle')}</p>
            </ScrollAnimation>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#0A5950] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">MT</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('sportsTraining.testimonials.clients.athlete1.name')}</h3>
                    <p className={`${isDark ? 'text-white/70' : 'text-black/70'} text-sm`}>{t('sportsTraining.testimonials.clients.athlete1.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/80' : 'text-black/80'} leading-relaxed`}>
                  "{t('sportsTraining.testimonials.clients.athlete1.content')}"
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-4">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#0A5950] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">SC</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('sportsTraining.testimonials.clients.athlete2.name')}</h3>
                    <p className={`${isDark ? 'text-white/70' : 'text-black/70'} text-sm`}>{t('sportsTraining.testimonials.clients.athlete2.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/80' : 'text-black/80'} leading-relaxed`}>
                  "{t('sportsTraining.testimonials.clients.athlete2.content')}"
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-5">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#0A5950] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">DR</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('sportsTraining.testimonials.clients.athlete3.name')}</h3>
                    <p className={`${isDark ? 'text-white/70' : 'text-black/70'} text-sm`}>{t('sportsTraining.testimonials.clients.athlete3.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/80' : 'text-black/80'} leading-relaxed`}>
                  "{t('sportsTraining.testimonials.clients.athlete3.content')}"
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-6">
              <div className={`${isDark ? 'bg-black border border-white' : 'bg-white border border-black'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#0A5950] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">EW</span>
                  </div>
                  <div>
                    <h3 className={`${isDark ? 'text-white font-semibold' : 'text-black font-semibold'}`}>{t('sportsTraining.testimonials.clients.athlete4.name')}</h3>
                    <p className={`${isDark ? 'text-white/70' : 'text-black/70'} text-sm`}>{t('sportsTraining.testimonials.clients.athlete4.role')}</p>
                  </div>
                </div>
                <p className={`${isDark ? 'text-white/80' : 'text-black/80'} leading-relaxed`}>
                  "{t('sportsTraining.testimonials.clients.athlete4.content')}"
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
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight whitespace-nowrap">{t('sportsTraining.cta.title')}</h2>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
            <p className="text-base md:text-lg text-white max-w-2xl mx-auto mb-10 whitespace-nowrap">{t('sportsTraining.cta.subtitle')}</p>
          </ScrollAnimation>
          <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button onClick={() => navigate('/contact')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 text-white shadow-lg hover:shadow-xl whitespace-nowrap" style={{ backgroundColor: '#0A5950' }}>
                {t('sportsTraining.cta.getStartedButton')}
              </button>
              <button onClick={() => navigate('/services')} className="btn-animate-strong rounded-lg px-6 py-3 font-bold text-base transition-all duration-300 bg-white text-[#0A5950] border-2 border-[#0A5950] hover:bg-[#0A5950] hover:text-white shadow-lg hover:shadow-xl whitespace-nowrap">
                {t('sportsTraining.cta.viewServicesButton')}
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <Footer />
    </div>
  )
}
