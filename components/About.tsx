export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About JR
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Celebrity Barber in the Heart of Oakland
            </h3>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              JR is a renowned celebrity barber based in Oakland, California, known for his exceptional 
              craftsmanship and attention to detail. With years of experience in the industry, JR has 
              built a reputation for delivering premium grooming services to some of the most notable 
              names in the music industry.
            </p>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              His clientele includes celebrated artists like <strong>Mistah FAB</strong> and 
              <strong> 3rd world lil blood</strong>, who trust JR with their signature looks. 
              At JR&apos;s Grooming Lounge, every cut is a masterpiece, blending traditional barbering 
              techniques with modern style.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Located in Oakland, JR&apos;s Grooming Lounge is more than just a barbershop—it&apos;s 
              a destination where artistry meets excellence. Whether you&apos;re looking for a fresh 
              fade, a classic cut, or a custom style, JR delivers precision and professionalism with 
              every appointment.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-lg">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Why Choose JR?</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-primary-600 text-2xl mr-3">✂️</span>
                <div>
                  <strong className="text-gray-900">Celebrity Experience</strong>
                  <p className="text-gray-700">Trusted by top artists and rappers</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 text-2xl mr-3">🎯</span>
                <div>
                  <strong className="text-gray-900">Precision Cuts</strong>
                  <p className="text-gray-700">Every detail matters</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 text-2xl mr-3">💎</span>
                <div>
                  <strong className="text-gray-900">Premium Service</strong>
                  <p className="text-gray-700">Professional grooming at its finest</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 text-2xl mr-3">📍</span>
                <div>
                  <strong className="text-gray-900">Oakland Location</strong>
                  <p className="text-gray-700">Conveniently located in the Bay Area</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

