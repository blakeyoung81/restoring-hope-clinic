import { Users, Stethoscope } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative section-padding text-white overflow-hidden min-h-[600px] flex items-center" style={{ background: 'linear-gradient(135deg, #2E5C8A 0%, #3B7CBD 50%, #5A9BD5 100%)' }}>
      {/* Enhanced background elements */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto container-padding text-center w-full">
        <div className="max-w-5xl mx-auto">
          {/* Main headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 fade-in leading-tight">
            Free Healthcare Network
            <span className="block text-white/90 mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold">Northwest Arkansas</span>
          </h1>

          <p className="text-white/95 mb-10 slide-up max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed font-light">
            Comprehensive medical, dental, and mental health services for unhoused families. 
            Student-led care with physician oversight.
          </p>

          {/* Call to action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center slide-up">
            <Link href="/get-care">
              <button
                className="inline-flex items-center justify-center gap-2 text-blue-600 bg-white hover:bg-gray-100 font-bold px-8 py-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 text-lg h-[56px] min-w-[200px]"
              >
                <Stethoscope className="w-5 h-5 mr-2" />
                Get Care Now
              </button>
            </Link>
            <Link href="/volunteer">
              <button
                className="inline-flex items-center justify-center gap-2 border-2 border-white bg-white/20 text-white hover:bg-white/30 font-semibold px-8 py-6 rounded-lg backdrop-blur-sm transition-all duration-300 text-lg shadow-lg hover:shadow-xl h-[56px] min-w-[200px]"
              >
                <Users className="w-5 h-5 mr-2" />
                Volunteer With Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
} 