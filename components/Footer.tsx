export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">JR&apos;s Grooming Lounge</h3>
            <p className="text-gray-400">
              Celebrity barber services in Oakland, California. 
              Where style meets precision.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <p className="text-gray-400 mb-2">
              <strong>Location:</strong> Oakland, California
            </p>
            <p className="text-gray-400 mb-2">
              <strong>Service:</strong> $50 per haircut
            </p>
            <p className="text-gray-400">
              <strong>Deposit:</strong> 50% ($25) required
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Follow Us</h4>
            <div className="space-y-2">
              <a
                href="https://www.instagram.com/cutsbyjr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors"
              >
                <span>📷</span>
                <span>@cutsbyjr</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} JR&apos;s Grooming Lounge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

