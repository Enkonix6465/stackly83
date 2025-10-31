import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, isAuthenticated } from '../utils/auth'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollAnimation from '../components/ScrollAnimation'
import { useTranslation } from 'react-i18next'

export default function Blog() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('all')
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains('dark'))
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])


  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login', { replace: true })
    }
  }, [navigate])

  const user = getCurrentUser()

  const blogPosts = [
    {
      id: 1,
      title: t('blogPage.blogPosts.takeCharge.title'),
      excerpt: t('blogPage.blogPosts.takeCharge.excerpt'),
      image: "/images/EBimg3.jpg",
      category: t('blogPage.blogPosts.takeCharge.category'),
      author: t('blogPage.blogPosts.takeCharge.author'),
      authorImage: "/images/63BT1.jpg",
      date: t('blogPage.blogPosts.takeCharge.date'),
      readTime: t('blogPage.blogPosts.takeCharge.readTime'),
      featured: true
    },
    {
      id: 2,
      title: t('blogPage.blogPosts.getMotivated.title'),
      excerpt: t('blogPage.blogPosts.getMotivated.excerpt'),
      image: "/images/EBimg4.jpg",
      category: t('blogPage.blogPosts.getMotivated.category'),
      author: t('blogPage.blogPosts.getMotivated.author'),
      authorImage: "/images/63BT2.jpg",
      date: t('blogPage.blogPosts.getMotivated.date'),
      readTime: t('blogPage.blogPosts.getMotivated.readTime'),
      featured: true
    },
    {
      id: 3,
      title: t('blogPage.blogPosts.boostMetabolism.title'),
      excerpt: t('blogPage.blogPosts.boostMetabolism.excerpt'),
      image: "/images/EBimg5.jpg",
      category: t('blogPage.blogPosts.boostMetabolism.category'),
      author: t('blogPage.blogPosts.boostMetabolism.author'),
      authorImage: "/images/63BT3.jpg",
      date: t('blogPage.blogPosts.boostMetabolism.date'),
      readTime: t('blogPage.blogPosts.boostMetabolism.readTime'),
      featured: true
    }
  ]

  const categories = [
    { name: 'all', label: t('blogPage.categories.all'), count: 3 },
    { name: 'wellness', label: t('blogPage.categories.wellness'), count: 1 },
    { name: 'motivation', label: t('blogPage.categories.motivation'), count: 1 },
    { name: 'nutrition', label: t('blogPage.categories.nutrition'), count: 1 }
  ]

  const trendingTopics = t('blogPage.trendingTopics.topics', { returnObjects: true })

  const handleBlogClick = (blogId) => {
    navigate(`/blog/${blogId}`)
  }

  return (
    <div className={`${isDark ? 'bg-gray-900' : 'bg-white'} text-black dark:text-white transition-colors`}>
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
  <source src="/EBv.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (darken video for readability) */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative z-10 px-6 max-w-4xl">
    <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
      <p className="text-sm tracking-widest text-blue-300 font-medium">
        {t('blogPage.showcase.tagline')}
      </p>
    </ScrollAnimation>
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
      <h1 className="mt-4 text-4xl font-extrabold mb-4 leading-tight text-white">
        {t('blogPage.showcase.title')}
      </h1>
    </ScrollAnimation>
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-3">
      <p className="mt-6 text-xl text-white/80 max-w-3xl mx-auto">
        {t('blogPage.showcase.subtitle')}
      </p>
    </ScrollAnimation>
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-4">
      <div className="mt-8 flex gap-4 justify-center">
        {/* Primary Button */}
        <a
          href="/services"
          className="btn-animate-strong inline-flex items-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-lg hover:shadow-xl"
          style={{ backgroundColor: '#2196F3' }}
        >
          {t('blogPage.showcase.subscribeButton')}
        </a>
      </div>
    </ScrollAnimation>
  </div>
</section>




      {/* Section: Learn Your Way */}
      <section className={`py-20 transition-colors duration-500 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Content */}
            <div className="space-y-6">
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
                <p className="text-blue-500 font-semibold text-sm tracking-wider uppercase">
                  {t('blogPage.learnYourWay.tagline', 'Learn how you want, where you want')}
                </p>
              </ScrollAnimation>
              
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
                <h2 className={`text-4xl font-extrabold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {t('blogPage.learnYourWay.title', "The world's largest selection of online courses")}
                </h2>
              </ScrollAnimation>
              
              <ScrollAnimation animation="slide-up" stagger="scroll-stagger-3">
                <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {t('blogPage.learnYourWay.description', 'Millions of people have used Kingster to decide which online course to take. We aggregate courses from many universities to help you find the best courses on almost any subject, wherever they exist. Our goal is to make online education work for everyone.')}
                </p>
              </ScrollAnimation>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                {[
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    ),
                    title: t('blogPage.learnYourWay.features.privateClasses', 'Private Classes')
                  },
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                        <line x1="8" y1="21" x2="16" y2="21"></line>
                        <line x1="12" y1="17" x2="12" y2="21"></line>
                      </svg>
                    ),
                    title: t('blogPage.learnYourWay.features.smallGroups', 'Small Groups')
                  },
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    ),
                    title: t('blogPage.learnYourWay.features.lifetimeAccess', 'Lifetime Access')
                  },
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                      </svg>
                    ),
                    title: t('blogPage.learnYourWay.features.onlineTutoring', 'Online Tutoring')
                  }
                ].map((feature, index) => {
                  const staggerClasses = ['scroll-stagger-4', 'scroll-stagger-5', 'scroll-stagger-6', 'scroll-stagger-1'];
                  const staggerClass = staggerClasses[index] || 'scroll-stagger-4';
                  
                  return (
                    <ScrollAnimation key={index} animation="fade-in" stagger={staggerClass}>
                      <div className="flex items-center space-x-3">
                        <div className="text-blue-500 flex-shrink-0">
                          {feature.icon}
                        </div>
                        <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {feature.title}
                        </h3>
                      </div>
                    </ScrollAnimation>
                  );
                })}
              </div>
            </div>

            {/* Right Side - Overlapping Images */}
            <div className="relative w-full h-[500px] lg:h-[600px] order-first lg:order-last">
              {/* Background Image - Larger, positioned back */}
              <div className="absolute top-0 right-0 w-[85%] h-[70%] rounded-2xl overflow-hidden shadow-2xl z-10">
                <img 
                  src="/images/EBImg1.jpg"
                  alt="Student learning online"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none"></div>
              </div>

              {/* Foreground Image - Smaller, positioned front and lower */}
              <div className="absolute bottom-0 left-0 w-[75%] h-[65%] rounded-2xl overflow-hidden shadow-2xl z-20">
                <img 
                  src="/images/EBimg2.jpg"
                  alt="Online collaboration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent pointer-events-none"></div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl z-0"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Latest News */}
      <section className={`py-20 transition-colors duration-500 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="mx-auto max-w-7xl px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
              <h2 className={`text-4xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t('blogPage.latestNews.title')}</h2>
            </ScrollAnimation>
            <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} text-lg max-w-2xl mx-auto`}>{t('blogPage.latestNews.subtitle')}</p>
            </ScrollAnimation>
          </div>
          
          {/* Articles Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post, index) => {
              const staggerClasses = ['scroll-stagger-3', 'scroll-stagger-4', 'scroll-stagger-5'];
              const staggerClass = staggerClasses[index] || 'scroll-stagger-3';
              
              return (
              <ScrollAnimation key={post.id} animation="slide-up" stagger={staggerClass}>
                <article 
                  className={`cursor-pointer group rounded-2xl shadow-lg hover:shadow-xl transition-shadow border ${
                    isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  } p-6`}
                  onClick={() => handleBlogClick(post.id)}
                >
                  {/* Image */}
                  <div className="mb-4 overflow-hidden rounded-lg">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Date */}
                  <div className="mb-2">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{post.date}</span>
                  </div>
                  
                  {/* Title */}
                  <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'} group-hover:text-blue-500 transition-colors duration-300`}>
                    {post.title}
                  </h3>
                  
                  {/* Description */}
                  <p className={`mb-4 text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {post.excerpt}
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center gap-2">
                    {post.authorImage ? (
                      <img
                        src={post.authorImage}
                        alt={post.author}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                    ) : (
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}>
                        <span className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                          {post.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    )}
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>by {post.author}</span>
                  </div>
                </article>
              </ScrollAnimation>
              );
            })}
          </div>
        </div>
      </section>


      {/* Section 4: Trending Topics */}
<section className={`relative py-20 transition-colors duration-500 overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
  {/* Background Image */}
  <div className="absolute inset-0 z-0">
    <img 
      src="/images/EH1img1.jpg" 
      alt="Education Background"
      className="w-full h-full object-cover opacity-10"
    />
    <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-gray-900/95' : 'bg-gradient-to-br from-white/95 via-blue-50/90 to-white/95'}`}></div>
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-4">
    {/* Heading */}
    <div className="text-center mb-16">
      <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
        <h2 className={`text-4xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {t('blogPage.trendingTopics.title')}
        </h2>
      </ScrollAnimation>
      <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} max-w-2xl mx-auto text-lg`}>
          {t('blogPage.trendingTopics.subtitle')}
        </p>
      </ScrollAnimation>
    </div>

    {/* Topics Container */}
    <div className="relative">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-blue-500 rounded-3xl"></div>
      </div>
      
      {/* Topics Grid */}
      <div className="relative grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 gap-6">
        {trendingTopics.map((topic, index) => {
          // Create staggered delays for each topic card
          const staggerClasses = ['scroll-stagger-3', 'scroll-stagger-4', 'scroll-stagger-5', 'scroll-stagger-6', 'scroll-stagger-1'];
          const staggerClass = staggerClasses[index] || 'scroll-stagger-3';
          
          // Define unique styling for each topic - all using blue variations
          const topicStyles = [
            { 
              bg: isDark ? 'bg-gray-800' : 'bg-white',
              border: isDark ? 'border-gray-700' : 'border-blue-200',
              accent: 'bg-blue-500',
              icon: '🤖'
            },
            { 
              bg: isDark ? 'bg-gray-800' : 'bg-white',
              border: isDark ? 'border-gray-700' : 'border-blue-200',
              accent: 'bg-blue-500',
              icon: '🎯'
            },
            { 
              bg: isDark ? 'bg-gray-800' : 'bg-white',
              border: isDark ? 'border-gray-700' : 'border-blue-200',
              accent: 'bg-blue-500',
              icon: '💻'
            },
            { 
              bg: isDark ? 'bg-gray-800' : 'bg-white',
              border: isDark ? 'border-gray-700' : 'border-blue-200',
              accent: 'bg-blue-500',
              icon: '💡'
            },
            { 
              bg: isDark ? 'bg-gray-800' : 'bg-white',
              border: isDark ? 'border-gray-700' : 'border-blue-200',
              accent: 'bg-blue-500',
              icon: '🌐'
            }
          ];
          
          const style = topicStyles[index] || topicStyles[0];
          
          return (
          <ScrollAnimation key={index} animation="slide-up" stagger={staggerClass}>
            <div className={`group relative ${style.bg} ${style.border} border-2 rounded-2xl p-6 cursor-pointer 
                           transition-all duration-300 hover:shadow-xl hover:scale-105`}>
              
              {/* Icon Container */}
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl ${style.accent} 
                              flex items-center justify-center shadow-lg group-hover:shadow-xl
                              group-hover:scale-110 transition-all duration-300 text-4xl`}>
                {style.icon}
              </div>
              
              {/* Topic Title */}
              <h3 className={`text-center font-bold text-lg mb-3 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}
                             group-hover:text-blue-500 transition-all duration-300`}>
                {topic}
              </h3>
              
              {/* Decorative Line */}
              <div className={`w-12 h-1 ${style.accent} mx-auto rounded-full 
                              opacity-60 group-hover:opacity-100 group-hover:w-16 transition-all duration-300`}></div>
            </div>
          </ScrollAnimation>
          );
        })}
      </div>
    </div>
  </div>
</section>


      {/* Section 5: Meet Our Education Experts */}
<section className={`py-20 transition-colors duration-500 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
  <div className="mx-auto max-w-7xl px-4">
    {/* Heading */}
    <div className="text-center mb-16">
      <ScrollAnimation animation="slide-up" stagger="scroll-stagger-1">
        <h2 className={`text-4xl font-extrabold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {t('blogPage.authors.title')}
        </h2>
      </ScrollAnimation>
      <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} text-lg max-w-2xl mx-auto`}>
          {t('blogPage.authors.subtitle')}
        </p>
      </ScrollAnimation>
    </div>

    {/* Experts Grid - Minimal Design */}
    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          name: t('blogPage.authors.sarah.name'),
          role: t('blogPage.authors.sarah.role'),
          image: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
          name: t('blogPage.authors.mike.name'),
          role: t('blogPage.authors.mike.role'),
          image: "https://randomuser.me/api/portraits/men/46.jpg"
        },
        {
          name: t('blogPage.authors.emma.name'),
          role: t('blogPage.authors.emma.role'),
          image: "https://randomuser.me/api/portraits/women/65.jpg"
        }
      ].map((expert, index) => {
        const staggerClasses = ['scroll-stagger-3', 'scroll-stagger-4', 'scroll-stagger-5'];
        const staggerClass = staggerClasses[index] || 'scroll-stagger-3';

        return (
          <ScrollAnimation key={index} animation="slide-up" stagger={staggerClass}>
            <div className={`relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 group ${
              isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
              {/* Profile Image Section */}
              <div className="relative p-8 flex flex-col items-center justify-center">
                <div className={`relative w-32 h-32 rounded-full border-4 shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-500 ${
                  isDark ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <img
                    src={expert.image}
                    alt={expert.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 text-center space-y-3">
                {/* Name */}
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {expert.name}
                </h3>
                
                {/* Role */}
                <p className="text-blue-500 font-semibold text-sm tracking-wide uppercase">
                  {expert.role}
                </p>
                
                {/* Social Icons */}
                <div className="flex gap-3 justify-center pt-4">
                  <button className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                    </svg>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-gray-500 text-white flex items-center justify-center hover:bg-gray-600 transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        );
      })}
    </div>
  </div>
</section>

      {/* Section 6: Call to Action */}
<section className="relative py-32 overflow-hidden">
  {/* Background Image with Overlay */}
  <div className="absolute inset-0 z-0">
    <img 
      src="/images/CTAc.jpg" 
      alt="Call to Action Background"
      className="w-full h-full object-cover"
    />
    {/* Dark overlay for better text readability */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/70"></div>
  </div>

  {/* Content */}
  <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
    <ScrollAnimation animation="fade-in" stagger="scroll-stagger-1">
      <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">
        {t('blogPage.cta.title')}
      </h2>
    </ScrollAnimation>
    
    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-2">
      <p className="text-lg text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
        {t('blogPage.cta.description')}
      </p>
    </ScrollAnimation>

    <ScrollAnimation animation="slide-up" stagger="scroll-stagger-3">
      <a
        href="/contact"
        className="btn-animate-strong inline-flex items-center justify-center rounded-lg px-8 py-4 font-bold text-lg transition-all duration-300 text-white shadow-2xl hover:shadow-3xl hover:scale-105"
        style={{ backgroundColor: '#2196F3' }}
      >
        {t('blogPage.cta.startFreelancingButton')}
      </a>
    </ScrollAnimation>
  </div>
</section>





      <Footer />
    </div>
  )
}
