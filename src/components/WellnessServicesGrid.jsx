import React from 'react'
import { useTranslation } from 'react-i18next'

const CARDS = [
  {
    titleKey: 'wellnessServices.sportsTraining.title',
    descriptionKey: 'wellnessServices.sportsTraining.description',
    img: '/images/63S1.jpg',
    href: '/contact',
  },
  {
    titleKey: 'wellnessServices.spaTherapies.title',
    descriptionKey: 'wellnessServices.spaTherapies.description',
    img: '/images/63S3.jpg',
    href: '/contact',
  },
  {
    titleKey: 'wellnessServices.holisticHealing.title',
    descriptionKey: 'wellnessServices.holisticHealing.description',
    img: '/images/63S7.jpg',
    href: '/contact',
  },
  {
    titleKey: 'wellnessServices.nutritionPlans.title',
    descriptionKey: 'wellnessServices.nutritionPlans.description',
    img: '/images/63S4.jpg',
    href: '/contact',
  },
  {
    titleKey: 'wellnessServices.mindfulLiving.title',
    descriptionKey: 'wellnessServices.mindfulLiving.description',
    img: '/images/63s5.jpg',
    href: '/contact',
  },
  {
    titleKey: 'wellnessServices.wellnessEvents.title',
    descriptionKey: 'wellnessServices.wellnessEvents.description',
    img: '/images/63S6.jpg',
    href: '/contact',
  },
]

export default function WellnessServicesGrid({
  eyebrow = 'wellnessServices.eyebrow',
  title = 'wellnessServices.title',
  subtitle = 'wellnessServices.subtitle',
  cards = CARDS,
}) {
  const { t } = useTranslation()
  
  return (
    <section id="wellness-grid" className="py-20 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold mb-3">{t(eyebrow)}</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">{t(title)}</h2>
          <p className="text-lg text-gray-600 dark:text-white/70 max-w-2xl mx-auto">{t(subtitle)}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, index) => (
            <article 
              key={c.titleKey} 
              className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800">
                <img 
                  src={c.img} 
                  alt={t(c.titleKey)} 
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    Course {index + 1}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {t(c.titleKey)}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {t(c.descriptionKey)}
                </p>

                {/* Call to Action */}
                <a
                  href={c.href || '/contact'}
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:gap-3 transition-all group"
                >
                  Learn More 
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-blue-500 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300 pointer-events-none" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


