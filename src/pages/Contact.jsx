import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowRight, ChevronDown } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "Select service",
    budget: "Select range",
    projectDetails: "",
    agreed: false,
  });

  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Here you would typically send the form data to a backend
  };

  const faqs = [
    {
      question: "What services does SKLASSICS TECHNOLOGIES offer?",
      answer: "We offer web development, digital design, wedding platforms, portfolio creation, AI solutions, and comprehensive business services tailored to your needs."
    },
    {
      question: "How quickly do you respond to inquiries?",
      answer: "We typically respond to all inquiries within 24 hours. For urgent matters, you can reach us via WhatsApp or call our direct line."
    },
    {
      question: "Do you work with international clients?",
      answer: "Yes, we work with clients globally. We have experience with international projects and can accommodate different timezones."
    },
    {
      question: "What is your typical project timeline?",
      answer: "Project timelines vary based on scope and complexity. During the consultation, we'll provide you with a detailed timeline and deliverables."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Absolutely! We provide ongoing maintenance, updates, and dedicated support to ensure your project continues to perform at its best."
    }
  ];

  return (
    <main className="bg-[#020817] text-white">
      {/* Hero Section */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -left-40 top-0 w-96 h-96 rounded-full blur-3xl bg-red-500/10"></div>
          <div className="absolute -right-40 bottom-0 w-96 h-96 rounded-full blur-3xl bg-blue-500/10"></div>
        </div>

        <div className="mx-auto max-w-7xl relative z-10">
          <nav className="text-sm text-slate-400 mb-6">Home &gt; Contact</nav>

          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            {/* Left - Text & CTA */}
            <div className="flex flex-col justify-center">
              <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">GET IN TOUCH</div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Let's Build Something <span className="text-red-500">Extraordinary</span>
              </h1>
              
              <p className="text-lg text-slate-300 mb-8">
                Have a project idea, need a consultation, or want to explore our services? We're here to turn your vision into reality.
              </p>

              <div className="flex gap-4">
                <a href="https://wa.me/6305490580" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-full font-semibold transition">
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a href="mailto:info@sklassics.com" className="inline-flex items-center gap-2 border border-red-500 hover:bg-red-500/10 px-6 py-3 rounded-full font-semibold transition">
                  <Mail className="h-5 w-5" />
                  Send Email
                </a>
              </div>

              <div className="mt-12 flex gap-6">
                {[
                  { label: "24hr Response", icon: "🚀" },
                  { label: "Global Clients", icon: "🌍" },
                  { label: "Dedicated Support", icon: "🤝" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm text-slate-300">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Images */}
            <div className="relative h-96 hidden lg:block">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-500">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" alt="office" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-10 w-56 h-56 rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" alt="team" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-20 left-0 w-40 h-40 rounded-xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=300&q=80" alt="work" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Quick View */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 border-t border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">WHAT WE OFFER</div>
            <h2 className="text-3xl sm:text-4xl font-bold">Our Services</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Web Development", desc: "Custom websites & applications built to perform" },
              { title: "AI Solutions", desc: "Intelligent automation and AI-powered tools" },
              { title: "Design Services", desc: "Stunning visual design & branding" },
              { title: "Business Growth", desc: "Strategy & solutions for scaling" }
            ].map((service, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-red-500/50 transition">
                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">CONTACT US</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Send Us a Message</h2>
            <p className="text-slate-300">Fill out the form below and our team will get back to you within 24 hours.</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            {/* Left - Contact Info */}
            <div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                <p className="text-slate-400 mb-8">
                  SKLASSICS TECHNOLOGIES PVT LTD is your trusted partner for web development, digital design, and digital innovation. Reach out anytime — we're here to help!
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <a href="mailto:info@sklassics.com" className="text-red-500 hover:text-red-400">info@sklassics.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Phone</div>
                      <a href="tel:6305490580" className="text-red-500 hover:text-red-400">6305490580</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MessageCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <a href="https://wa.me/6305490580" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400">6305490580</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Office Hours</div>
                      <p className="text-slate-400">Mon - Fri: 9:00 AM - 7:00 PM</p>
                      <p className="text-slate-400">Sat - Sun: Closed</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold">Address</div>
                      <p className="text-slate-400">H.no 1-3-201/34, Rajiv Enclave Kapra, Yapral, ECIL, Hyderabad, Telangana, India — 500062</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-500/20 mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-red-500" />
                </div>
                <h4 className="text-xl font-bold text-center mb-2">Hyderabad, India</h4>
                <p className="text-slate-400 text-center text-sm">
                  Heart of India's technology hub. Serving clients across the nation and globally.
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-8">
                <h4 className="text-lg font-bold mb-6">Why Choose Us</h4>
                <ul className="space-y-3">
                  {[
                    "50+ Projects Delivered",
                    "100+ Happy Clients",
                    "24 Hour Response Time",
                    "Expert Support Team"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span className="text-sm text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right - Form */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-bold mb-6">Tell Us About Your Project</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none transition"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Service Needed *</label>
                    <div className="relative">
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white focus:border-red-500 focus:outline-none transition appearance-none"
                      >
                        <option>Web Development</option>
                        <option>Digital Design</option>
                        <option>AI Solutions</option>
                        <option>Wedding Platform</option>
                        <option>Portfolio Design</option>
                        <option>Other</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Budget Range</label>
                    <div className="relative">
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white focus:border-red-500 focus:outline-none transition appearance-none"
                      >
                        <option>Select range</option>
                        <option>₹25,000 - ₹50,000</option>
                        <option>₹50,000 - ₹1,00,000</option>
                        <option>₹1,00,000 - ₹5,00,000</option>
                        <option>₹5,00,000+</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Project Details</label>
                  <textarea
                    name="projectDetails"
                    value={formData.projectDetails}
                    onChange={handleChange}
                    placeholder="Describe your project, goals, requirements, and timeline..."
                    rows="5"
                    className="w-full rounded-lg bg-slate-900 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-red-500 focus:outline-none transition resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="agreed"
                    name="agreed"
                    checked={formData.agreed}
                    onChange={handleChange}
                    className="rounded border border-white/20 bg-slate-900"
                    required
                  />
                  <label htmlFor="agreed" className="text-sm text-slate-400">
                    I agree to be contacted by SKLASSICS TECHNOLOGIES regarding my inquiry
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-full transition inline-flex items-center justify-center gap-2"
                >
                  Submit Inquiry
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">FAQ</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-300">Find answers to common questions about working with us.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/10 transition"
                >
                  <span className="font-semibold text-left">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-red-500 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                
                {openFaq === i && (
                  <div className="px-6 py-4 border-t border-white/10 bg-white/5 text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl grid gap-6 sm:grid-cols-4">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "30+", label: "AI Solutions" },
            { value: "100+", label: "Happy Clients" },
            { value: "5+", label: "Years Experience" }
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <div className="text-3xl font-bold text-red-400">{stat.value}</div>
              <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-gradient-to-r from-red-500/10 to-blue-500/10 p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Get Exclusive Updates</h3>
              <p className="text-slate-400">Subscribe for the latest projects, AI innovations, and wedding platform recommendations.</p>
            </div>
            <div className="flex items-center gap-3">
              <input className="rounded-full bg-slate-900 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500" placeholder="Enter your email" />
              <button className="rounded-full bg-red-500 hover:bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Ready to <span className="text-red-500">Get Started?</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Whether it's a website, AI solution, or business consultation — we're just a message away.
          </p>

          <div className="flex justify-center gap-4">
            <a href="https://wa.me/6305490580" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 px-8 py-3 rounded-full font-semibold">
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/ourworks" className="inline-flex items-center gap-2 border border-red-500 hover:bg-red-500/10 px-8 py-3 rounded-full font-semibold">
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;