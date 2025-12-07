"use client";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-[#C71132]">KLEAWORK</span>
              <span className="ml-2 text-sm font-light">DIGITAL LLC</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="hover:text-[#C71132] transition-colors">Services</a>
              <a href="#about" className="hover:text-[#C71132] transition-colors">About</a>
              <a href="#contact" className="hover:text-[#C71132] transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#C71132] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="glass-strong rounded-3xl p-12 md:p-16 shadow-2xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-[#C71132]">Digital</span> Excellence
              <br />
              <span className="text-gray-700">Delivered</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform your brand with cutting-edge digital solutions. From web design to video production, we bring your vision to life.
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-[#C71132] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#a00e28] transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-gray-100 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-[#C71132]">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to elevate your brand
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 transform hover:-translate-y-2 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Web Design</h3>
              <p className="text-gray-600">
                Modern, responsive websites that captivate your audience and drive conversions.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 transform hover:-translate-y-2 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Graphic Design</h3>
              <p className="text-gray-600">
                Eye-catching visuals that communicate your brand message effectively.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 transform hover:-translate-y-2 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Brand Identity</h3>
              <p className="text-gray-600">
                Comprehensive brand identity design that sets you apart from competitors.
              </p>
            </div>

            {/* Service Card 4 */}
            <div className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 transform hover:-translate-y-2 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Social Media Management</h3>
              <p className="text-gray-600">
                Strategic social media presence that engages and grows your audience.
              </p>
            </div>

            {/* Service Card 5 */}
            <div className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 transform hover:-translate-y-2 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Digital Marketing</h3>
              <p className="text-gray-600">
                Data-driven marketing strategies that maximize ROI and business growth.
              </p>
            </div>

            {/* Service Card 6 */}
            <div className="glass rounded-2xl p-8 hover:glass-strong transition-all duration-300 transform hover:-translate-y-2 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Video Production</h3>
              <p className="text-gray-600">
                Professional video content that tells your story and captivates viewers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-strong rounded-3xl p-12 md:p-16 shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="text-[#C71132]">Kleawork Digital</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We are a full-service digital agency dedicated to helping businesses thrive in the digital landscape. 
                With expertise spanning web design, branding, social media, and video production, we deliver 
                comprehensive solutions that drive real results.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-5xl font-bold text-[#C71132] mb-2">100+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#C71132] mb-2">50+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#C71132] mb-2">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-gray-100 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="text-[#C71132]">Touch</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to elevate your digital presence? Contact us today!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Address */}
            <div className="glass rounded-2xl p-8 text-center hover:glass-strong transition-all duration-300 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Address</h3>
              <p className="text-gray-600">
                30 N Gould St, Ste R<br />
                Sheridan, WY 82801<br />
                USA
              </p>
            </div>

            {/* Phone */}
            <div className="glass rounded-2xl p-8 text-center hover:glass-strong transition-all duration-300 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Phone</h3>
              <a href="tel:+905337611382" className="text-gray-600 hover:text-[#C71132] transition-colors">
                +90 (533) 761 1382
              </a>
            </div>

            {/* Email */}
            <div className="glass rounded-2xl p-8 text-center hover:glass-strong transition-all duration-300 shadow-lg">
              <div className="w-16 h-16 bg-[#C71132] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Email</h3>
              <a href="mailto:info@kleaworkagency.com" className="text-gray-600 hover:text-[#C71132] transition-colors">
                info@kleaworkagency.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-[#C71132] mb-4">KLEAWORK</h3>
              <p className="text-gray-400">
                Digital excellence delivered through innovative solutions and creative expertise.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-gray-400 hover:text-[#C71132] transition-colors">Services</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-[#C71132] transition-colors">About</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-[#C71132] transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <p className="text-gray-400 text-sm">
                EIN: 36-5157418<br />
                Kleawork Digital LLC<br />
                Wyoming, USA
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Kleawork Digital LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}
