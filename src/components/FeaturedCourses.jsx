import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clock, BookOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function FeaturedCourses() {
  const { t } = useTranslation()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDark, setIsDark] = useState(false)

  // Detect dark mode
  useState(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains('dark'))
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  })

  const courses = [
    {
      id: 1,
      title: 'Data Science and Machine Learning',
      category: 'Data Science',
      curriculum: '7 Curriculum',
      duration: '1m 25d 12h 50m',
      price: 'Free',
      rating: 3.67,
      votes: 3,
      image: '/images/EH1img1.jpg'
    },
    {
      id: 2,
      title: 'React & Redux Complete Course',
      category: 'Web Development',
      curriculum: '4 Curriculum',
      duration: '1m 16d 3h',
      price: 'Free',
      rating: 3.00,
      votes: 4,
      image: '/images/EH1img2.jpg'
    },
    {
      id: 3,
      title: 'Full Stack Web Development Bootcamp',
      category: 'Web Development',
      curriculum: '7 Curriculum',
      duration: '30d 5h 50m',
      price: '$40',
      rating: 4.00,
      votes: 2,
      image: '/images/EH1img3.jpg'
    },
    {
      id: 4,
      title: 'UI/UX Design Fundamentals',
      category: 'Design',
      curriculum: '8 Curriculum',
      duration: '2m 10d 8h',
      price: '$55',
      rating: 4.50,
      votes: 5,
      image: '/images/EH1img4.jpg'
    },
    {
      id: 5,
      title: 'Advanced Data Analytics with R',
      category: 'Data Analytics',
      curriculum: '6 Curriculum',
      duration: '1m 5d 15h',
      price: 'Free',
      rating: 4.20,
      votes: 8,
      image: '/images/EH1img5.jpg'
    },
    {
      id: 6,
      title: 'Financial Planning & Investment Strategies',
      category: 'Finance',
      curriculum: '9 Curriculum',
      duration: '3m 2d 20h',
      price: '$75',
      rating: 4.80,
      votes: 12,
      image: '/images/EH1img6.jpg'
    }
  ]

  const coursesPerPage = 3
  const totalPages = Math.ceil(courses.length / coursesPerPage)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(
          <span key={i} className="text-yellow-400">★</span>
        )
      } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
        stars.push(
          <span key={i} className="text-yellow-400">★</span>
        )
      } else {
        stars.push(
          <span key={i} className="text-gray-300">★</span>
        )
      }
    }
    return stars
  }

  const visibleCourses = courses.slice(
    currentIndex * coursesPerPage,
    (currentIndex + 1) * coursesPerPage
  )

  return (
    <section className={`py-20 transition-colors duration-500 ${isDark ? 'bg-gray-900' : 'bg-gradient-to-b from-blue-50 to-white'}`}>
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className={`text-4xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              FEATURED COURSES
            </h2>
            <div className="mt-2 h-1 w-24 bg-blue-600 rounded"></div>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              className={`p-3 border-2 rounded-lg transition-all duration-300 ${
                isDark 
                  ? 'border-gray-600 hover:bg-blue-600 hover:border-blue-600 text-white' 
                  : 'border-gray-300 hover:bg-blue-600 hover:border-blue-600 hover:text-white'
              }`}
              aria-label="Previous courses"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className={`p-3 border-2 rounded-lg transition-all duration-300 ${
                isDark 
                  ? 'border-gray-600 hover:bg-blue-600 hover:border-blue-600 text-white' 
                  : 'border-gray-300 hover:bg-blue-600 hover:border-blue-600 hover:text-white'
              }`}
              aria-label="Next courses"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCourses.map((course) => (
            <div
              key={course.id}
              className={`rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                isDark ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              {/* Course Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* Course Content */}
              <div className="p-6">
                {/* Price */}
                <div className="mb-3">
                  <span className="text-2xl font-bold text-blue-600">
                    {course.price}
                  </span>
                </div>

                {/* Title */}
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {course.title}
                </h3>

                {/* Category & Curriculum */}
                <div className={`flex items-center gap-2 mb-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span>{course.category}</span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {course.curriculum}
                  </span>
                </div>

                {/* Divider */}
                <div className={`border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} mb-4`}></div>

                {/* Duration */}
                <div className={`flex items-center gap-2 mb-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {renderStars(course.rating)}
                  </div>
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    ({course.votes} votes, average: {course.rating.toFixed(2)} out of 5)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? 'bg-blue-600 w-8'
                  : isDark ? 'bg-gray-600' : 'bg-gray-300'
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

