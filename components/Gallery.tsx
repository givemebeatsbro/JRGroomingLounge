'use client'

import { useState } from 'react'

// Placeholder images - in production, these would be fetched from Instagram API
// For now, using placeholder images that can be replaced with actual Instagram content
const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&h=800&fit=crop',
    alt: 'Celebrity client haircut',
    client: 'Mistah FAB'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop',
    alt: 'Professional barber cut',
    client: '3rd world lil blood'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=800&fit=crop',
    alt: 'Fresh fade',
    client: 'Celebrity Client'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=800&fit=crop',
    alt: 'Precision cut',
    client: 'Celebrity Client'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b7d?w=800&h=800&fit=crop',
    alt: 'Barber work',
    client: 'Celebrity Client'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1622296242080-2b5f1c4e4d7d?w=800&h=800&fit=crop',
    alt: 'Style transformation',
    client: 'Celebrity Client'
  },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Celebrity Gallery
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            See the work that makes JR the go-to barber for celebrities
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg transform transition-all hover:scale-105"
              onClick={() => setSelectedImage(image.id)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="font-semibold text-lg">{image.client}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.instagram.com/cutsbyjr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all transform hover:scale-105"
          >
            <span>📷</span>
            Follow @cutsbyjr on Instagram
          </a>
        </div>

        {/* Modal for enlarged image */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-[90vh]">
              <img
                src={galleryImages.find(img => img.id === selectedImage)?.src}
                alt={galleryImages.find(img => img.id === selectedImage)?.alt}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

