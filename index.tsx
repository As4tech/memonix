import React, { useState, useEffect } from 'react';

interface FormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    service: 'general',
    message: ''
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const services = [
    {
      title: 'Digital Guidance',
      desc: 'We provide comprehensive guidance in the usage of computers, smartphones, tablets and any other digital device. The aim is to leave you feeling confident and self-reliant.',
      icon: '📱'
    },
    {
      title: 'IT Assistance',
      desc: "If your digital device breaks down or you simply have an urgent need, we're ready to offer you assistance within a few hours. Simply send us an email (memonixtech@gmail.com), explain your situation, and we'll get back to you asap.",
      icon: '🛠️'
    },
    {
      title: 'IT Management',
      desc: "Let us guide you in managing computers and IT devices in your house or office, so you'll feel ready to tackle any future issues yourself. Give us a call or WhatsApp (+233246166303) to learn more.",
      icon: '⚙️'
    },
    {
      title: 'Installation',
      desc: "Do you have a new device that has to be installed? Don't worry, we're here to help you out. Whether it's a TV, smartphone, laptop, tablet or a piece of software, we'll have you up and running in no time.",
      icon: '🔧'
    },
    {
      title: 'Mobile Service',
      desc: 'Mobile phones repairing, flashing, decoding, unlocking and many more. Contact us via email (memonixtech@gmail.com) or WhatsApp (+233246166303) for quick mobile solutions.',
      icon: '📲'
    }
  ];

  useEffect(() => {
    const sections = ['home', 'services', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + (window.innerHeight / 2);
      let currentSection = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = section;
            break;
          }
        }
      }
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.currentTarget;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Mock submission - in real app, send to API/email service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    // Optionally reset form
    setFormData({ name: '', email: '', service: 'general', message: '' });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Fixed Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-lg z-50 border-b border-gray-200">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MemonixTech
          </h1>
          <ul className="flex space-x-8 items-center">
            <li>
              <button
                onClick={() => scrollToSection('home')}
                className={`px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                  activeSection === 'home'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('services')}
                className={`px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                  activeSection === 'services'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                Services
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('contact')}
                className={`px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                  activeSection === 'contact'
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 flex items-center justify-center text-white pt-16">
        <div className="container mx-auto px-6 text-center space-y-8 max-w-4xl">
          <h2 className="text-6xl md:text-7xl font-bold mb-4 leading-tight">
            Empowering Your <span className="text-yellow-300">Digital</span> World
          </h2>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
            MemonixTech is your trusted IT partner providing expert services in digital guidance, assistance, management, installation, and mobile repairs to make you confident and self-reliant.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-white text-blue-600 px-12 py-4 rounded-full font-bold text-xl hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Get IT Help Now
          </button>
          <div className="flex justify-center space-x-8 mt-12 text-lg opacity-80">
            <span>📧 memonixtech@gmail.com</span>
            <span>📱 +233246166303 (WhatsApp)</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-20 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-gray-800">Our Comprehensive IT Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From hands-on guidance to quick repairs, we cover all your digital needs to keep you connected and efficient.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                  <span>{service.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 text-center mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center text-lg">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center space-y-6 mb-20 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold">Ready to Get Started?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Reach out for personalized IT support. We'll respond within hours via email or WhatsApp.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8 text-center lg:text-left">
              <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-center lg:justify-start space-x-4 text-2xl p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                  <span className="text-yellow-300">📧</span>
                  <p className="text-lg">memonixtech@gmail.com</p>
                </div>
                <div className="flex items-center justify-center lg:justify-start space-x-4 text-2xl p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                  <span className="text-yellow-300">📱</span>
                  <p className="text-lg">+233 246 166 303 (Call/WhatsApp)</p>
                </div>
              </div>
              <p className="text-lg opacity-80 mt-8">
                Urgent issues? Email us your situation for assistance within hours. For management or installation inquiries, WhatsApp us directly!
              </p>
            </div>

            {/* Interactive Form */}
            <form onSubmit={handleSubmit} className="space-y-6 bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div>
                <label className="block text-lg font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-yellow-300 focus:outline-none focus:bg-white/30 transition-all duration-300 text-lg"
                />
              </div>

              <div>
                <label className="block text-lg font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-yellow-300 focus:outline-none focus:bg-white/30 transition-all duration-300 text-lg"
                />
              </div>

              <div>
                <label className="block text-lg font-semibold mb-2">Service Needed</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 rounded-xl bg-white/20 text-white border border-white/30 focus:border-yellow-300 focus:outline-none focus:bg-white/30 transition-all duration-300 text-lg appearance-none"
                >
                  <option value="general">General IT Inquiry</option>
                  <option value="guidance">Digital Guidance</option>
                  <option value="assistance">IT Assistance (Urgent)</option>
                  <option value="management">IT Management</option>
                  <option value="installation">Installation Services</option>
                  <option value="mobile">Mobile Phone Service</option>
                </select>
              </div>

              <div>
                <label className="block text-lg font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  placeholder="Describe your issue or needs..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-yellow-300 focus:outline-none focus:bg-white/30 transition-all duration-300 text-lg resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-300 to-yellow-400 text-blue-900 py-4 rounded-xl font-bold text-xl hover:from-yellow-400 hover:to-yellow-500 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                Send Message & Get Help
              </button>

              {submitted && (
                <div className="text-center p-4 bg-green-500/20 rounded-xl border border-green-400/50 animate-pulse">
                  <p className="font-bold text-lg">✅ Message sent successfully! We'll reply ASAP.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center space-y-4">
          <h3 className="text-2xl font-bold mb-4">MemonixTech</h3>
          <p className="text-gray-400 max-w-md mx-auto">
            Your reliable IT solutions provider. Empowering digital confidence one device at a time.
          </p>
          <div className="flex flex-wrap justify-center space-x-6 space-y-2 text-lg pt-4">
            <a href="mailto:memonixtech@gmail.com" className="hover:text-blue-400 transition-colors">📧 Email</a>
            <a href="https://wa.me/233246166303" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">📱 WhatsApp</a>
          </div>
          <p className="text-sm text-gray-500 mt-8">
            &copy; 2024 MemonixTech. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
