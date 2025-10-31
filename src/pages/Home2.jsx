import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, logoutUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Counter from '../components/Counter'
import Footer from '../components/Footer'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Home2() {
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
  

  const user = getCurrentUser()

  function handleLogout() {
    logoutUser()
    navigate('/login', { replace: true })
  }
  

  return (
    <div className={`${isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <Navbar user={user} />

      {/* 1 Showcase */}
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
          <source src="/EH2v.mp4" type="video/mp4" />
          {t('common.videoNotSupported')}
        </video>

        {/* Overlay (darken video for readability) */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl">
          <motion.h1 
            className="text-4xl font-extrabold leading-tight text-white whitespace-nowrap"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('home2.showcase.title')}
          </motion.h1>
          <motion.p 
            className="mt-6 text-xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t('home2.showcase.subtitle')}
          </motion.p>
          <motion.div 
            className="mt-8 flex gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* Primary Button */}
            <a
              href="/services"
              className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
              style={{ backgroundColor: '#2196F3' }}
            >
              {t('home2.showcase.exploreButton')}
            </a>

            {/* Secondary Button */}
            <a
              href="/contact"
              className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 bg-white text-blue-600 border-2 border-blue-500 hover:bg-blue-500 hover:text-white shadow-lg hover:shadow-xl"
            >
              {t('home2.showcase.reachOutButton')}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Our Best Services - Category Section */}
      <section
        id="our-best-services"
        className={`py-24 transition-colors duration-300 ${
          isDark ? 'bg-gray-900' : 'bg-gray-50'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          {/* Header Section */}
          <div className="text-center mb-16">
            <motion.p 
              className="text-blue-500 uppercase tracking-wider text-sm font-semibold mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {t('home2.bestServices.label', 'SERVICES')}
            </motion.p>
            <motion.h2 
              className={`text-4xl font-extrabold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {t('home2.bestServices.title', 'Our Best Services')}
            </motion.h2>
          </div>

          {/* Services Grid - 4x2 */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.businessAnalysis.title', 'Business Analysis'),
                subtitle: t('home2.bestServices.services.businessAnalysis.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm4 18H6V4h7v5h5zm-4-4H8v-2h6zm-4-6h4v2h-4z"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.reportsAnalysis.title', 'Reports Analysis'),
                subtitle: t('home2.bestServices.services.reportsAnalysis.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m.31-8.86c-1.77-.45-2.34-.94-2.34-1.67c0-.84.79-1.43 2.1-1.43c1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81c0 1.79 1.49 2.69 3.66 3.21c1.95.46 2.34 1.15 2.34 1.87c0 .53-.39 1.39-2.1 1.39c-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77c-.01-2.2-1.9-2.96-3.66-3.42"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.profitPlanning.title', 'Profit Planning'),
                subtitle: t('home2.bestServices.services.profitPlanning.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V5h14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.projectReporting.title', 'Project Reporting'),
                subtitle: t('home2.bestServices.services.projectReporting.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.estatePlanning.title', 'Estate Planning'),
                subtitle: t('home2.bestServices.services.estatePlanning.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11z"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.securityEnhanced.title', 'Security Enhanced'),
                subtitle: t('home2.bestServices.services.securityEnhanced.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5c0-2.64-2.05-4.78-4.65-4.96"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.cloudComputing.title', 'Cloud Computing'),
                subtitle: t('home2.bestServices.services.cloudComputing.subtitle', 'We always provide people a complete solution focused of any business.')
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" className="w-12 h-12 text-blue-500">
                    <path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5zm-2 16l-4-4l1.41-1.41L10 14.17l6.59-6.59L18 9z"/>
                  </svg>
                ),
                title: t('home2.bestServices.services.cryptocurrency.title', 'Cryptocurrency'),
                subtitle: t('home2.bestServices.services.cryptocurrency.subtitle', 'We always provide people a complete solution focused of any business.')
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                className={`p-6 rounded-xl text-center transition-all duration-300 hover:shadow-xl ${
                  isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-blue-50'
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-blue-50'
                  }`}>
                    {service.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className={`text-lg font-bold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {service.title}
                </h3>

                {/* Subtitle */}
                <p className={`text-sm leading-relaxed ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {service.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Counter Section */}
      <section
        id="education-stats"
        className="relative py-32 md:py-40 overflow-hidden"
        style={{
          backgroundImage: "url('/images/EH2img1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                number: 820,
                label: t('home2.educationStats.coursesPublished', 'Courses Published')
              },
              {
                number: 152,
                label: t('home2.educationStats.qualifiedStaff', 'Qualified Staff')
              },
              {
                number: 550,
                label: t('home2.educationStats.happyStudents', 'Happy Students')
              },
              {
                number: 25,
                label: t('home2.educationStats.yearsExperience', 'Years of Experience')
              }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                viewport={{ once: true }}
              >
                {/* Number with Counter */}
                <div className="mb-4">
                  <Counter target={stat.number} suffix="" textColor="text-white" />
                </div>

                {/* Label */}
                <p className="text-lg font-medium text-white/90">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-24 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              {t('home2.testimonials.title')}
            </h2>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: t('home2.testimonials.clients.sophia.name'),
                role: t('home2.testimonials.clients.sophia.role'),
                content: t('home2.testimonials.clients.sophia.content'),
                rating: 4,
                image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                name: t('home2.testimonials.clients.david.name'),
                role: t('home2.testimonials.clients.david.role'),
                content: t('home2.testimonials.clients.david.content'),
                rating: 4,
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                name: t('home2.testimonials.clients.aisha.name'),
                role: t('home2.testimonials.clients.aisha.role'),
                content: t('home2.testimonials.clients.aisha.content'),
                rating: 5,
                image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="text-center">
                {/* Profile Image */}
                <div className="mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover"
                  />
                </div>

                {/* Name */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {testimonial.name}
                </h3>

                {/* Role */}
                <p className="text-sm text-gray-600 mb-4">
                  {testimonial.role}
                </p>

                {/* Quote */}
                <p className="text-sm text-gray-700 leading-relaxed mb-4 text-left">
                  "{testimonial.content}"
                </p>

                {/* Stars */}
                <div className="flex justify-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Because You Matter Template Section */}
      <section
        id="because-you-matter"
        className={`py-24 transition-colors duration-300 ${
          isDark ? 'bg-gray-900' : 'bg-white'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          {/* Header Section */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className={`text-4xl font-extrabold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {t('home2.becauseYouMatter.title')}
            </motion.h2>
            <motion.p 
              className={`text-gray-700 max-w-2xl mx-auto ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {t('home2.becauseYouMatter.subtitle')}
            </motion.p>
          </motion.div>

          {/* Three Column Content Section */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                image: '/images/EH2img2.jpg',
                title: t('home2.becauseYouMatter.services.familyMedicine.title'),
                description: t('home2.becauseYouMatter.services.familyMedicine.description')
              },
              {
                image: '/images/EH2img3.jpg',
                title: t('home2.becauseYouMatter.services.certifiedProfessionals.title'),
                description: t('home2.becauseYouMatter.services.certifiedProfessionals.description')
              },
              {
                image: '/images/Eh2img4.jpg',
                title: t('home2.becauseYouMatter.services.improveLife.title'),
                description: t('home2.becauseYouMatter.services.improveLife.description')
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-lg mb-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Title */}
                <motion.h3 
                  className={`text-lg font-semibold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  {item.title}
                </motion.h3>

                {/* Description */}
                <motion.p 
                  className={`text-sm leading-relaxed ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 + 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  {item.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section
        id="contact-cta"
        className="relative h-[70vh] w-full flex items-center"
        style={{
          backgroundImage: "url('/images/EH2CTA.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 w-full">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Blue CTA Box - Left Side */}
            <motion.div
              className="bg-blue-600 p-10 rounded-lg shadow-2xl max-w-md"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t('home2.contactCta.title')}
              </h2>
              
              {/* Subtitle */}
              <p className="text-white/90 text-base mb-6 leading-relaxed">
                {t('home2.contactCta.subtitle')}
              </p>

              {/* Contact Button */}
              <button
                className="w-full bg-white text-blue-600 font-bold py-3 px-6 rounded-md hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {t('home2.contactCta.button')}
              </button>
            </motion.div>

            {/* Right Side - Empty for background image to show through */}
            <div></div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
