import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import PricingPlans from '../components/PricingPlans'
import FeaturedCourses from '../components/FeaturedCourses'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import { useTranslation } from 'react-i18next'

export default function Services() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login', { replace: true })
    }
    // Theme detection
    const checkDark = () => setIsDark(document.documentElement.classList.contains('dark'))
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [navigate])

  // Smooth scroll to section if hash is present
  useEffect(() => {
    const { hash } = window.location
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 0)
      }
    }
  }, [])

  const user = getCurrentUser()

  return (
    <div className={`${isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <Navbar user={user} />

      {/* Showcase */}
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
          <source src="/ESv.mp4" type="video/mp4" />
          {t('services.video.notSupported')}
        </video>

        {/* Overlay (darken video for readability) */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl">
          <h1 className="text-4xl font-extrabold mb-4 leading-tight text-white">
            {t('services.showcase.title')}
          </h1>
          <p className="mt-6 text-xl text-white/80 max-w-3xl mx-auto">
            {t('services.showcase.subtitle')}
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            {/* Primary Button */}
            <a
              href="/services"
              className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
              style={{ backgroundColor: '#2563EB' }}
            >
              {t('services.showcase.exploreButton')}
            </a>

            {/* Secondary Button */}
            <a
              href="/contact"
              className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
              style={{ backgroundColor: '#2563EB' }}
            >
              {t('services.showcase.reachOutButton')}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <FeaturedCourses />

      {/* Pricing section with fixed background image */}
      <PricingPlans bgImage="/images/EAimg3.jpg" />

      {/* Three Column Info Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #1e3a8a 100%)' }}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Our Courses Card */}
            <ScrollAnimation animation="fade-up" delay={0}>
              <div className="text-white text-center h-full flex flex-col">
                <div className="mb-6">
                  <span className="text-5xl">📚</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">
                  {t('services.infoSection.courses.title')}
                </h3>
                <p className="mb-6 text-white/90">
                  {t('services.infoSection.courses.description')}
                </p>
                <ul className="text-left mb-8 space-y-2 flex-grow">
                  <li className="text-white/90">{t('services.infoSection.courses.feature1')}</li>
                  <li className="text-white/90">{t('services.infoSection.courses.feature2')}</li>
                  <li className="text-white/90">{t('services.infoSection.courses.feature3')}</li>
                </ul>
                <div>
                  <button className="border-2 border-white text-white px-6 py-3 rounded hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold uppercase tracking-wide">
                    {t('services.infoSection.courses.button')}
                  </button>
                </div>
              </div>
            </ScrollAnimation>

            {/* Our Teachers Card */}
            <ScrollAnimation animation="fade-up" delay={200}>
              <div className="text-white text-center h-full flex flex-col">
                <div className="mb-6">
                  <span className="text-5xl">👥</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">
                  {t('services.infoSection.teachers.title')}
                </h3>
                <p className="mb-6 text-white/90">
                  {t('services.infoSection.teachers.description')}
                </p>
                <ul className="text-left mb-8 space-y-2 flex-grow">
                  <li className="text-white/90">{t('services.infoSection.teachers.feature1')}</li>
                  <li className="text-white/90">{t('services.infoSection.teachers.feature2')}</li>
                  <li className="text-white/90">{t('services.infoSection.teachers.feature3')}</li>
                </ul>
                <div>
                  <button className="border-2 border-white text-white px-6 py-3 rounded hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold uppercase tracking-wide">
                    {t('services.infoSection.teachers.button')}
                  </button>
                </div>
              </div>
            </ScrollAnimation>

            {/* Admission Process Card */}
            <ScrollAnimation animation="fade-up" delay={400}>
              <div className="text-white text-center h-full flex flex-col">
                <div className="mb-6">
                  <span className="text-5xl">📋</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">
                  {t('services.infoSection.admission.title')}
                </h3>
                <p className="mb-6 text-white/90">
                  {t('services.infoSection.admission.description')}
                </p>
                <ul className="text-left mb-8 space-y-2 flex-grow">
                  <li className="text-white/90">{t('services.infoSection.admission.feature1')}</li>
                  <li className="text-white/90">{t('services.infoSection.admission.feature2')}</li>
                  <li className="text-white/90">{t('services.infoSection.admission.feature3')}</li>
                </ul>
                <div>
                  <button className="border-2 border-white text-white px-6 py-3 rounded hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold uppercase tracking-wide">
                    {t('services.infoSection.admission.button')}
                  </button>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Working Process Section */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: 'url("/images/63S3.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative mx-auto max-w-7xl px-4">
          {/* Section Header */}
          <ScrollAnimation animation="fade-up">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 bg-blue-600 text-white">
                {t('services.workingProcess.badge')}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                {t('services.workingProcess.title')}
              </h2>
            </div>
          </ScrollAnimation>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Step 1 */}
            <ScrollAnimation animation="fade-right" delay={0}>
              <div className="relative">
                <div className="flex items-start gap-6 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      1
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {t('services.workingProcess.step1.title')}
                    </h3>
                    <p className="text-gray-600">
                      {t('services.workingProcess.step1.description')}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Step 2 */}
            <ScrollAnimation animation="fade-left" delay={200}>
              <div className="relative md:mt-20">
                <div className="flex items-start gap-6 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      2
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {t('services.workingProcess.step2.title')}
                    </h3>
                    <p className="text-gray-600">
                      {t('services.workingProcess.step2.description')}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Step 3 */}
            <ScrollAnimation animation="fade-right" delay={400}>
              <div className="relative">
                <div className="flex items-start gap-6 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      3
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {t('services.workingProcess.step3.title')}
                    </h3>
                    <p className="text-gray-600">
                      {t('services.workingProcess.step3.description')}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            {/* Step 4 */}
            <ScrollAnimation animation="fade-left" delay={600}>
              <div className="relative md:mt-20">
                <div className="flex items-start gap-6 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      4
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {t('services.workingProcess.step4.title')}
                    </h3>
                    <p className="text-gray-600">
                      {t('services.workingProcess.step4.description')}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* CTA - Education consultation */}
      <section 
        id="cta" 
        className="py-20 relative overflow-hidden min-h-[600px]"
        style={{
          backgroundImage: 'url("/images/ESCTA.jpg")',
          backgroundSize: 'contain',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            {/* Yellow Border Box */}
            <div className="border-4 border-yellow-500 p-8 md:p-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                {t('services.cta.title')}
              </h2>
              <p className="text-base md:text-lg text-white/90 mb-8 leading-relaxed">
                {t('services.cta.subtitle')}
              </p>
              
              {/* Button */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg px-8 py-3 font-semibold text-base text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {t('services.cta.button')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


