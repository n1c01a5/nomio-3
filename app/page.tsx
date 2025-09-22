'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Wifi,
  Laptop,
  Coffee,
  Globe,
  CheckCircle,
  ArrowRight,
  Code,
  Waves,
  Lightbulb
} from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    investmentAmount: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/assets/lancing-beach-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover z-0"
            style={{
              minWidth: '100%',
              minHeight: '100%',
              width: 'auto',
              height: 'auto'
            }}
          >
            <source src="/assets/hero-1080p.webm" type="video/webm" />
            <source src="/assets/hero-1080p.mp4" type="video/mp4" />
            <source src="/assets/lancing-beach-web.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>


        <div className="relative z-20 text-center px-8 max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-8">
            <Globe className="w-6 h-6 mr-3 text-white" />
            <span className="text-sm font-bold tracking-wider uppercase text-white/90">
              Nomio Digital — Lombok 2025
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-purple-300 via-blue-300 to-teal-300 bg-clip-text text-transparent">
              Code by the Coast
            </span>
            <span className="block text-white font-normal mt-4">
              Ship from Paradise
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
            Lombok's first tech-optimized workspace where innovators launch startups,
            ship products, and scale ventures while living the ultimate digital nomad dream.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={scrollToForm}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center cursor-pointer"
            >
              Launch with us
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-semibold rounded-full transition-all duration-300">
              Download Deck
            </button>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-50/50 to-teal-50/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
                Think. Build. Scale.
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-teal-600 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We're creating Indonesia's premier tech hub where ambitious builders combine
              cutting-edge infrastructure with tropical tranquility to accelerate innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Code className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Tech-First Infrastructure</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Gigabit fiber, redundant power systems, ergonomic workstations,
                and 24/7 technical support designed for serious builders.
              </p>
            </div>

            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Waves className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Island Energy</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Morning surf sessions, beachside brainstorming, sunset hackathons.
                Harness the creative power of tropical inspiration.
              </p>
            </div>

            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-teal-50 to-teal-100 hover:from-teal-100 hover:to-teal-200 transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Innovation Network</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Connect with funded founders, seasoned CTOs, and rising talents
                building the next generation of global tech companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Form Section */}
      <section ref={formRef} className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-20 left-20 w-40 h-40 bg-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-60 h-60 bg-blue-400/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
              Ready to Build?
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Join the founding circle of innovators shaping Lombok's tech revolution.
              Limited founding memberships available.
            </p>
          </div>

          <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20">
            <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Founding Member Application
            </h3>

            {isSubmitted ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Application Submitted!</h4>
                <p className="text-lg text-slate-600">
                  Our team will review your application and send detailed information within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-0 bg-white text-slate-900 placeholder-slate-400 transition-colors duration-300 text-lg"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-0 bg-white text-slate-900 placeholder-slate-400 transition-colors duration-300 text-lg"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>


                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Investment Interest *
                  </label>
                  <select
                    name="investmentAmount"
                    required
                    value={formData.investmentAmount}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-0 bg-white text-slate-900 transition-colors duration-300 text-lg"
                  >
                    <option value="">Select investment range</option>
                    <option value="15k-35k">$15,000 - $35,000</option>
                    <option value="35k-75k">$35,000 - $75,000</option>
                    <option value="75k-150k">$75,000 - $150,000</option>
                    <option value="150k-300k">$150,000 - $300,000</option>
                    <option value="300k+">$300,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Tell us about your vision
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-0 bg-white text-slate-900 placeholder-slate-400 resize-none transition-colors duration-300 text-lg"
                    placeholder="What are you building? What excites you about joining Nomio?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
                >
                  Apply for Founding Membership
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}