
'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-indigo-600" style={{fontFamily: 'Pacifico, serif'}}>
                WebAnalyzer
              </div>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-indigo-600 font-medium">Dashboard</Link>
              <Link href="/analyze" className="text-gray-700 hover:text-indigo-600 font-medium">Analyze</Link>
              <Link href="/compare" className="text-gray-700 hover:text-indigo-600 font-medium">Compare</Link>
              <Link href="/reports" className="text-gray-700 hover:text-indigo-600 font-medium">Reports</Link>
              <Link href="/portfolio" className="text-gray-700 hover:text-indigo-600 font-medium">Portfolio</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8" style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20digital%20analytics%20dashboard%20with%20clean%20geometric%20patterns%2C%20professional%20workspace%20environment%2C%20soft%20blue%20and%20white%20color%20scheme%2C%20minimalist%20design%20with%20data%20visualization%20elements%2C%20gradient%20background%2C%20tech%20company%20office%20atmosphere%2C%20high-tech%20interface%20design%2C%20contemporary%20business%20setting&width=1920&height=800&seq=hero-bg&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="absolute inset-0 bg-white/80"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="w-full text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Analyze Your Website's Performance
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Get comprehensive insights into your website's performance, SEO, accessibility, and user experience. 
              Receive actionable recommendations to optimize your site and boost your online presence.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/analyze" className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer">
                Start Analysis
              </Link>
              <Link href="/compare" className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 border border-indigo-600 transition-colors whitespace-nowrap cursor-pointer">
                Compare URLs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Website Analysis</h2>
            <p className="text-lg text-gray-600">All the tools you need to optimize your website's performance</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-speed-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Performance</h3>
              <p className="text-gray-600">Monitor loading speed, Core Web Vitals, and optimization opportunities</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-search-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">SEO Analysis</h3>
              <p className="text-gray-600">Comprehensive SEO audit with keyword optimization suggestions</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-wheelchair-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-600">WCAG compliance check and accessibility improvement recommendations</p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-user-heart-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">User Experience</h3>
              <p className="text-gray-600">UX evaluation with mobile responsiveness and usability insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Simple 3-step process to analyze your website</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Enter URL</h3>
              <p className="text-gray-600">Simply paste your website URL into our analyzer</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Get Analysis</h3>
              <p className="text-gray-600">Our AI analyzes performance, SEO, accessibility, and UX</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Optimize</h3>
              <p className="text-gray-600">Implement our actionable recommendations to improve your site</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">50K+</div>
              <div className="text-indigo-200">Websites Analyzed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-indigo-200">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-indigo-200">Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-indigo-200">Optimization Tips</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Optimize Your Website?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Start analyzing your website today and get actionable insights to improve your online presence.
          </p>
          <Link href="/analyze" className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer inline-block">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4" style={{fontFamily: 'Pacifico, serif'}}>
                WebAnalyzer
              </div>
              <p className="text-gray-400">
                The comprehensive website analysis platform for performance, SEO, accessibility, and UX optimization.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/analyze" className="hover:text-white cursor-pointer">Performance Analysis</Link></li>
                <li><Link href="/analyze" className="hover:text-white cursor-pointer">SEO Audit</Link></li>
                <li><Link href="/analyze" className="hover:text-white cursor-pointer">Accessibility Check</Link></li>
                <li><Link href="/analyze" className="hover:text-white cursor-pointer">UX Evaluation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Tools</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/analyze" className="hover:text-white cursor-pointer">Website Analyzer</Link></li>
                <li><Link href="/compare" className="hover:text-white cursor-pointer">URL Comparison</Link></li>
                <li><Link href="/reports" className="hover:text-white cursor-pointer">Report Generator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white cursor-pointer">Documentation</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">API Reference</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer">Contact Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 WebAnalyzer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
