import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, logoutUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import { useTranslation } from 'react-i18next'

export default function About() {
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
   const highlights = [
    t("about.aboutSection.highlights.verifiedFreelancers"),
    t("about.aboutSection.highlights.securePayments"),
    t("about.aboutSection.highlights.globalTalentPool"),
    t("about.aboutSection.highlights.support"),
  ];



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
    <source src="/EAv.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (darken video for readability) */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative z-10 px-6 max-w-4xl">
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
      <h1 className="mt-4 text-4xl font-extrabold mb-4 leading-tight text-white whitespace-nowrap">
        Empowering Education Excellence
      </h1>
    </ScrollAnimation>
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
      <p className="mt-6 text-xl text-white/80 max-w-3xl mx-auto">
        Innovative learning experiences that inspire creativity and prepare students for success.
      </p>
    </ScrollAnimation>
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-3">
      <div className="mt-8 flex gap-4 justify-center flex-wrap">
        {/* Primary Button */}
        <a
          href="/contact"
          className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
          style={{ backgroundColor: '#2196F3' }}
        >
          Start Learning Today
        </a>
        
        {/* Secondary Button */}
        <a
          href="/services"
          className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg border-2 border-white text-white bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-105"
        >
          Explore Programs
        </a>
      </div>
    </ScrollAnimation>
  </div>
</section>




      {/* 2) Mission & Vision Overview */}
<section
        id="mission-vision"
      className={`py-20 transition-colors duration-500 ${
          isDark ? 'bg-gray-900' : 'bg-gray-50'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
                <h2 className={`text-3xl md:text-4xl font-bold mb-6 leading-tight ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Our Mission & Vision for Education Excellence
                </h2>
              </ScrollAnimation>

              {/* Mission */}
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-3">
                <div className="mb-6">
                  <h3 className={`text-xl font-bold mb-3 flex items-center gap-2 ${
                    isDark ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                    </svg>
                    Our Mission
                  </h3>
                  <p className={`text-base leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    To empower every student with high-quality, accessible education that nurtures critical thinking, creativity, and lifelong learning. We strive to create an inclusive learning environment where diverse minds collaborate, innovate, and grow together.
                  </p>
      </div>
    </ScrollAnimation>
    
              {/* Vision */}
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-4">
                <div className="mb-8">
                  <h3 className={`text-xl font-bold mb-3 flex items-center gap-2 ${
                    isDark ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                    Our Vision
                  </h3>
                  <p className={`text-base leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    To be the world's leading education platform, transforming lives through innovative learning experiences that prepare students for the challenges of tomorrow. We envision a future where quality education knows no boundaries.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Core Values */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <ScrollAnimation animation="slide-up" stagger="scroll-stagger-5">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className={`font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Student-Centered Learning
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Personalized education paths tailored to each student's unique learning style and goals.
                      </p>
                    </div>
                  </div>
                </ScrollAnimation>

                <ScrollAnimation animation="slide-up" stagger="scroll-stagger-6">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className={`font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Innovation & Excellence
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Cutting-edge technology and teaching methods that deliver exceptional results.
                      </p>
                    </div>
                  </div>
                </ScrollAnimation>
              </div>

              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-6">
                <button className="inline-flex items-center px-6 py-3 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl">
                  Discover More
                </button>
              </ScrollAnimation>
            </div>

            {/* Right Content - Image and Testimonial */}
            <div className="relative">
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-7">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/EAimg1.jpg"
                    alt="Happy Students"
                    className="w-full h-[500px] object-cover"
                  />
                  
                  {/* Testimonial Card */}
                  <div className={`absolute bottom-6 left-6 right-6 p-6 rounded-lg shadow-xl backdrop-blur-sm ${
                    isDark ? 'bg-gray-900/90' : 'bg-white/90'
                  }`}>
                    <p className={`text-sm italic leading-relaxed ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      "The personalized approach and supportive community have made all the difference in my learning journey. I've grown not just academically, but as a person."
                    </p>
                  </div>
          </div>
        </ScrollAnimation>
            </div>
    </div>
  </div>
      </section>

      {/* 3) Who We Are */}
      <section
        id="who-we-are"
        className={`py-20 transition-colors duration-500 ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Left Side - Image */}
            <div className="lg:col-span-1">
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full min-h-[700px]">
                  <img
                    src="/images/EAimg2.jpg"
                    alt="Who We Are - Professional Team"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Empowering Learners Worldwide
                    </h3>
                    <p className="text-white/90 text-sm">
                      Building the future through quality education
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>

            {/* Right Content - Who We Are Information */}
            <div className="lg:col-span-2 h-full">
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
                <div className="mb-12">
                  <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Who We Are
                  </h2>
                  <p className={`text-base leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    We are a leading education platform dedicated to transforming lives through accessible, high-quality learning experiences. Our diverse community of educators, students, and innovators work together to create an environment where knowledge thrives and dreams become reality.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Programs Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                      </svg>
                    ),
                    title: "Computer Science",
                    description: "Master programming, algorithms, AI, and software development with cutting-edge technology and expert faculty guidance."
                  },
                  {
                    icon: (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                        <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
                      </svg>
                    ),
                    title: "Business Management",
                    description: "Develop leadership skills, strategic thinking, and business acumen for successful careers in management and entrepreneurship."
                  },
                  {
                    icon: (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7zm2 6.172V4h2v4.172a3 3 0 00.879 2.12l1.027 1.028a4 4 0 00-2.171.102l-.47.156a4 4 0 01-2.53 0l-.563-.187a1.993 1.993 0 00-.114-.035l1.063-1.063A3 3 0 009 8.172z" clipRule="evenodd"/>
                      </svg>
                    ),
                    title: "Applied Sciences",
                    description: "Explore biology, chemistry, physics, and environmental science through hands-on research and laboratory experiences."
                  },
                  {
                    icon: (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                      </svg>
                    ),
                    title: "Engineering",
                    description: "Build innovative solutions in mechanical, electrical, civil, and software engineering with state-of-the-art facilities."
                  },
                  {
                    icon: (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1zm-5 8.274l-.818 2.552c.25.112.526.174.818.174.292 0 .569-.062.818-.174L5 10.274zm10 0l-.818 2.552c.25.112.526.174.818.174.292 0 .569-.062.818-.174L15 10.274z" clipRule="evenodd"/>
                      </svg>
                    ),
                    title: "Law & Justice",
                    description: "Pursue legal studies with comprehensive programs in constitutional law, criminal justice, and international law."
                  },
                  {
                    icon: (
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"/>
                      </svg>
                    ),
                    title: "Art & Design",
                    description: "Express creativity through graphic design, fine arts, digital media, and interactive design programs."
                  }
                ].map((program, index) => (
                  <ScrollAnimation 
                    key={index}
                    animation="slide-up" 
                    stagger={`scroll-stagger-${index + 3}`}
                  >
                    <div className={`p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border ${
                      isDark ? 'bg-gray-700 border-gray-600 hover:bg-gray-650' : 'bg-gray-50 border-gray-200 hover:bg-white'
                    }`}>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                            {program.icon}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className={`text-lg font-bold mb-2 ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {program.title}
                          </h3>
                          <p className={`text-sm leading-relaxed ${
                            isDark ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {program.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) Why Choose Us - Certifications & Accreditations */}
      <section
        id="whyChooseUs"
        className="relative overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/EH1img3.jpg"
            alt="Education Excellence Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-24">
          {/* Main Content Area */}
          <div className="text-center mb-16">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Why Choose Us
              </h2>
            </ScrollAnimation>
            
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
                We are committed to delivering world-class education backed by recognized certifications and accreditations. Our platform is trusted by thousands of students worldwide for quality, innovation, and excellence.
              </p>
            </ScrollAnimation>
            
            <ScrollAnimation animation="slide-up" stagger="scroll-stagger-3">
              <button className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl bg-blue-500 hover:bg-blue-600">
                Explore Our Programs
              </button>
            </ScrollAnimation>
          </div>

          {/* Separator Line */}
          <div className="border-t border-white/20 mb-16"></div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                ),
                title: "Accredited Programs",
                description: "All our courses and programs are internationally accredited and recognized by leading educational bodies worldwide."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                  </svg>
                ),
                title: "Expert Faculty",
                description: "Learn from industry professionals and certified educators with years of real-world experience and academic excellence."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                ),
                title: "Industry Certifications",
                description: "Earn recognized certificates upon completion that boost your resume and validate your skills in the job market."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                  </svg>
                ),
                title: "Global Community",
                description: "Join a diverse network of over 50,000+ students and alumni from 120+ countries across the globe."
              }
            ].map((feature, index) => (
              <ScrollAnimation 
                key={index} 
                animation="slide-up" 
                stagger={`scroll-stagger-${index + 4}`}
              >
                <div className="rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border bg-white/10 border-white/30 text-white backdrop-blur-sm hover:bg-white/20">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-white text-center">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 text-sm text-center leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>


      {/* 5) Our Expert Teachers */}
      <section
        id="ourTeam"
        className={`py-20 transition-colors duration-500 ${
          isDark ? 'bg-gray-800' : 'bg-gray-50'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          {/* Header */}
          <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
            <div className="text-center mb-16">
              <h2 className={`text-4xl font-bold tracking-wide mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                OUR EXPERT TEACHERS
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-yellow-600 via-green-600 to-yellow-600 mx-auto"></div>
            </div>
          </ScrollAnimation>
          
          {/* Team Members Grid - 4 columns */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "SARAH ANDERSON",
                role: "Principal & Co-Director",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                bgColor: 'bg-white',
                featured: false
              },
              {
                name: "DAVID MARTINEZ",
                role: "Academic Director",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                bgColor: 'bg-white',
                featured: false
              },
              {
                name: "EMMA THOMPSON",
                role: "Digital Learning Coordinator",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                bgColor: 'bg-white',
                featured: false
              },
              {
                name: "MICHAEL CHEN",
                role: "Head of STEM Programs",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                bgColor: 'bg-white',
                featured: false
              }
            ].map((teacher, index) => (
              <ScrollAnimation 
                key={index} 
                animation="slide-up" 
                stagger={`scroll-stagger-${index + 2}`}
              >
                <div className={`${teacher.bgColor} shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group`}>
                  {/* Teacher Image */}
                  <div className="relative overflow-hidden border-4 border-white mx-4 mt-4">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-72 object-cover transition-all duration-500 group-hover:blur-sm group-hover:scale-110"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  {/* Teacher Info */}
                  <div className="p-6 text-center">
                    <h3 className={`text-lg font-bold mb-2 tracking-wide ${
                      teacher.featured 
                        ? 'text-white' 
                        : 'text-gray-900'
                    }`}>
                      {teacher.name}
                  </h3>
                    <p className={`text-sm mb-4 ${
                      teacher.featured 
                        ? 'text-white/90' 
                        : 'text-gray-700'
                    }`}>
                      {teacher.role}
                    </p>
                    
                    {/* Decorative Line */}
                    <div className={`w-12 h-0.5 mx-auto mb-6 ${
                      teacher.featured 
                        ? 'bg-white' 
                        : 'bg-blue-600'
                    }`}></div>
                  
                  {/* Social Media Icons */}
                    <div className="flex justify-center space-x-4">
                      <a
                        href="https://www.facebook.com/"
                        className="transition-all duration-300 hover:scale-110"
                        style={{ color: '#1877F2' }}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a
                        href="https://x.com/"
                        className="transition-all duration-300 hover:scale-110"
                        style={{ color: '#1DA1F2' }}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                    <a
                        href="https://www.instagram.com/"
                        className="transition-all duration-300 hover:scale-110"
                        style={{ color: '#E4405F' }}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 6) Call-to-Action Section */}
      <section
        id="cta"
        className="relative overflow-hidden text-white"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/EH1img5.jpg"
            alt="Education Excellence"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-transparent"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-24">
          <div className="max-w-2xl">
            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight text-white">
                Excellence In Education For Student Success
              </h2>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-2">
              <p className="text-base md:text-lg text-white/90 mb-6 leading-relaxed">
                Empowering learners with innovative programs, expert faculty, and cutting-edge resources to achieve their academic and career goals.
              </p>
            </ScrollAnimation>

            <ScrollAnimation animation="fade-in" stagger="scroll-stagger-3">
              <a
                href="/services"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-md text-white transition-all duration-300 hover:scale-105 shadow-xl bg-blue-600 hover:bg-blue-700"
              >
                Discover More
              </a>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


