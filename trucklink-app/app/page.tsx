'use client';

import React, { useState, useEffect } from 'react';

export default function Home() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const showPage = (pageName: string) => {
    setActivePage(pageName);
    setMobileMenuOpen(false); // Close mobile menu on navigation
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => showPage('home')}
            >
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg">
                <svg className="text-white" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 17H7A5 5 0 0 1 7 7h2m6 10h2a5 5 0 0 0 0-10h-2m-6 5h8" />
                  <rect x="1" y="3" width="15" height="13" rx="2" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">TruckLink</h1>
                <p className="text-xs text-blue-600">Morocco</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => showPage('home')} className="text-gray-700 hover:text-blue-600 font-medium">Home</button>
              <button onClick={() => showPage('search')} className="text-gray-700 hover:text-blue-600 font-medium">Find Drivers</button>
              <button onClick={() => showPage('about')} className="text-gray-700 hover:text-blue-600 font-medium">About</button>
              <button onClick={() => showPage('login')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Sign In</button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={toggleMobileMenu}>
              <svg id="menuIcon" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div id="mobileMenu" className="pb-4 space-y-2 md:hidden">
              <button onClick={() => showPage('home')} className="block w-full text-left py-2 text-gray-700">Home</button>
              <button onClick={() => showPage('search')} className="block w-full text-left py-2 text-gray-700">Find Drivers</button>
              <button onClick={() => showPage('about')} className="block w-full text-left py-2 text-gray-700">About</button>
              <button onClick={() => showPage('login')} className="block w-full text-left py-2 bg-blue-600 text-white rounded-lg px-4">Sign In</button>
            </div>
          )}
        </div>
      </header>

      {/* Pages */}
      <main>
        {/* Home Page */}
        <div id="homePage" className={`page ${activePage === 'home' ? '' : 'hidden'}`}>
          <div className="bg-gradient-to-br from-blue-50 to-white min-h-screen">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                  Connect with <span className="text-blue-600">Professional Truck Drivers</span> Across Morocco
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                  The leading platform connecting businesses with verified truck drivers for reliable freight and goods transportation throughout Morocco
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => showPage('search')} className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 text-lg font-semibold">
                    🔍 Find a Driver Now
                  </button>
                  <button onClick={() => showPage('login')} className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 text-lg font-semibold">
                    🚛 Register as Driver
                  </button>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <h2 className="text-3xl font-bold text-center mb-12">Why Choose TruckLink Morocco?</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-3xl">
                    🛡️
                  </div>
                  <h3 className="text-xl font-bold mb-3">Verified Drivers</h3>
                  <p className="text-gray-600">All drivers are verified with valid documentation, insurance, and permits for safe transport</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-3xl">
                    📍
                  </div>
                  <h3 className="text-xl font-bold mb-3">Nationwide Coverage</h3>
                  <p className="text-gray-600">Access drivers operating in all major cities and regions across Morocco</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-3xl">
                    💬
                  </div>
                  <h3 className="text-xl font-bold mb-3">Direct Communication</h3>
                  <p className="text-gray-600">Contact drivers directly via phone or chat to negotiate rates and schedules</p>
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="bg-gray-50 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                      🔍
                    </div>
                    <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">1</div>
                    <h3 className="font-bold text-lg mb-2">Search</h3>
                    <p className="text-gray-600 text-sm">Find drivers by city, truck type, or capacity</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                      📊
                    </div>
                    <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">2</div>
                    <h3 className="font-bold text-lg mb-2">Compare</h3>
                    <p className="text-gray-600 text-sm">View profiles, ratings, and truck specifications</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                      📞
                    </div>
                    <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">3</div>
                    <h3 className="font-bold text-lg mb-2">Contact</h3>
                    <p className="text-gray-600 text-sm">Reach out via phone or internal messaging</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                      ✅
                    </div>
                    <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">4</div>
                    <h3 className="font-bold text-lg mb-2">Transport</h3>
                    <p className="text-gray-600 text-sm">Agree on terms and get your goods delivered</p>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-12 text-center text-white">
                <h2 className="text-3xl font-bold mb-4">Ready to Start Transporting?</h2>
                <p className="text-xl mb-8 opacity-90">Join hundreds of businesses and drivers using TruckLink Morocco</p>
                <button onClick={() => showPage('login')} className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 text-lg font-semibold">
                  Get Started Today
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Search Page */}
        <div id="searchPage" className={`page ${activePage === 'search' ? '' : 'hidden'}`}>
          <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold mb-8">Find Professional Drivers</h1>

              {/* Search Filters */}
              <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">City/Region</label>
                    <select className="w-full border border-gray-300 rounded-lg p-3">
                      <option>All Cities</option>
                      <option>Casablanca</option>
                      <option>Rabat</option>
                      <option>Fes</option>
                      <option>Marrakech</option>
                      <option>Tangier</option>
                      <option>Agadir</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Truck Type</label>
                    <select className="w-full border border-gray-300 rounded-lg p-3">
                      <option>All Types</option>
                      <option>Flatbed Trailer</option>
                      <option>Box Van</option>
                      <option>Refrigerated Truck</option>
                      <option>Tanker Truck</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Minimum Capacity</label>
                    <select className="w-full border border-gray-300 rounded-lg p-3">
                      <option>Any Capacity</option>
                      <option>5+ tons</option>
                      <option>10+ tons</option>
                      <option>15+ tons</option>
                      <option>20+ tons</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Driver Cards */}
              <div className="space-y-6">
                {/* Driver 1 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center text-6xl">
                          🚛
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-2xl font-bold">Ahmed Benali</h3>
                              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">✓ Verified</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>⭐ <strong>4.8</strong> (47 reviews)</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4">Professional driver with 10+ years experience in national freight transport</p>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-gray-700">
                            <span>🚛 <strong>Truck:</strong> Flatbed Trailer</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-700">
                            <span>📦 <strong>Capacity:</strong> 25 tons</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-700">
                            <span>📍 <strong>Base:</strong> Casablanca</span>
                          </div>
                        </div>
                        <div className="mb-4">
                          <strong className="text-sm text-gray-700">Operating Regions:</strong>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">Casablanca</span>
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">Rabat</span>
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">Kenitra</span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
                            📞 Call +212 6XX XXX XXX
                          </button>
                          <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-semibold">
                            💬 Send Message
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Driver 2 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center text-6xl">
                          🚚
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-2xl font-bold">Youssef El Amrani</h3>
                              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">✓ Verified</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>⭐ <strong>4.9</strong> (62 reviews)</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4">Specialized in cold chain logistics and perishable goods</p>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-gray-700">
                            <span>🚛 <strong>Truck:</strong> Refrigerated Truck</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-700">
                            <span>📦 <strong>Capacity:</strong> 15 tons</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-700">
                            <span>📍 <strong>Base:</strong> Tangier</span>
                          </div>
                        </div>
                        <div className="mb-4">
                          <strong className="text-sm text-gray-700">Operating Regions:</strong>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">Tangier</span>
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">Tetouan</span>
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">Larache</span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
                            📞 Call +212 6XX XXX XXX
                          </button>
                          <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 font-semibold">
                            💬 Send Message
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Page */}
        <div id="loginPage" className={`page ${activePage === 'login' ? '' : 'hidden'}`}>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12">
            <div className="max-w-md mx-auto px-4">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                    👤
                  </div>
                  <h2 className="text-3xl font-bold">Welcome Back</h2>
                  <p className="text-gray-600 mt-2">Sign in to your TruckLink account</p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">I am a:</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="py-3 px-4 rounded-lg border-2 border-gray-300 hover:border-blue-600 font-semibold">
                      🚛 Driver
                    </button>
                    <button className="py-3 px-4 rounded-lg border-2 border-gray-300 hover:border-blue-600 font-semibold">
                      📦 Company
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email or Phone</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg p-3" placeholder="Enter your email or phone" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Password</label>
                    <input type="password" className="w-full border border-gray-300 rounded-lg p-3" placeholder="Enter your password" />
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
                    Sign In
                  </button>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-gray-600">Don't have an account? <a href="#" className="text-blue-600 font-semibold hover:underline">Register here</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About Page */}
        <div id="aboutPage" className={`page ${activePage === 'about' ? '' : 'hidden'}`}>
          <div className="min-h-screen bg-white py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-bold mb-8">About TruckLink Morocco</h1>
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-6">
                  TruckLink Morocco is the leading digital platform connecting businesses with professional truck drivers across Morocco. We're revolutionizing the freight and logistics industry by making it easier, faster, and more reliable to find transportation services.
                </p>
                <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
                <p className="text-gray-700 mb-6">
                  To digitize Morocco's transportation sector and provide a transparent, efficient marketplace where businesses and drivers can connect directly, negotiate fairly, and build lasting professional relationships.
                </p>
                <h2 className="text-2xl font-bold mt-8 mb-4">Why We Built This</h2>
                <p className="text-gray-700 mb-6">
                  Traditional freight coordination in Morocco relied on phone calls, middlemen, and word-of-mouth recommendations. We saw an opportunity to bring transparency, verification, and efficiency to this vital industry through technology.
                </p>
                <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
                <p className="text-gray-700">
                  <strong>Email:</strong> contact@trucklink.ma<br />
                  <strong>Phone:</strong> +212 5XX XXX XXX<br />
                  <strong>Address:</strong> Casablanca, Morocco
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🚛</span>
                <span className="font-bold text-xl">TruckLink Morocco</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting businesses with professional truck drivers across Morocco
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => showPage('search')} className="hover:text-white">Find Drivers</button></li>
                <li><button onClick={() => showPage('login')} className="hover:text-white">Register</button></li>
                <li><button className="hover:text-white">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => showPage('about')} className="hover:text-white">About Us</button></li>
                <li><button className="hover:text-white">Contact</button></li>
                <li><button className="hover:text-white">Careers</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button className="hover:text-white">Terms of Service</button></li>
                <li><button className="hover:text-white">Privacy Policy</button></li>
                <li><button className="hover:text-white">Cookie Policy</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 TruckLink Morocco. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}