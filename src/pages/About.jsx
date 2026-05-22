import { Link } from "react-router-dom";
import { ArrowRight, Users, MapPin, Mail, Phone, Lightbulb, Heart, Star, Zap, Eye, Award } from "lucide-react";

function About() {
  return (
    <main className="bg-[#020817] text-white">
      {/* Hero Section */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 relative overflow-hidden">
        <div className="absolute -left-20 top-10 w-80 h-80 rounded-full blur-3xl bg-red-500/10"></div>
        <div className="absolute -right-20 bottom-10 w-80 h-80 rounded-full blur-3xl bg-blue-500/10"></div>
        
        <div className="mx-auto max-w-7xl relative z-10">
          <nav className="text-sm text-slate-400 mb-6">Home &gt; About Us</nav>
          
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            {/* Left Side - Text & Images */}
            <div className="relative">
              <div className="absolute -top-20 -left-10 w-64 h-64 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" alt="design work" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 -left-5 w-48 h-48 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-500">
                <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80" alt="portfolio work" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right Side - Text */}
            <div className="mt-80">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                About<span className="text-red-500"> SKLASSICS </span>
                <span className="text-red-500">TECHNOLOGIES PVT LTD</span>
              </h1>
              
              <p className="mt-6 text-lg text-slate-300">
                A trusted technology and service brand delivering innovative digital solutions, creative designs, and professional business services across India.
              </p>

              {/* Stats */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                {[
                  { value: "50+", label: "Projects Delivered" },
                  { value: "30+", label: "Happy Clients" },
                  { value: "3+", label: "Years Experience" },
                  { value: "100%", label: "Client Satisfaction" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold text-red-400">{stat.value}</div>
                    <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-full font-semibold">
                  Get In Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/ourworks" className="inline-flex items-center gap-2 border border-red-500 hover:bg-red-500/10 px-6 py-3 rounded-full font-semibold">
                  Explore Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 border-t border-white/10">
        <div className="mx-auto max-w-7xl text-center">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">INTRODUCTION</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Who We Are</h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Innovative, reliable, modern, and customer-focused — that's the foundation of everything we do.
          </p>

          <div className="mt-12 rounded-2xl border border-red-500/30 bg-red-500/5 p-8">
            <p className="text-slate-300 leading-relaxed">
              SKLASSICS TECHNOLOGIES PVT LTD is a forward-thinking technology company committed to transforming ideas into impactful digital experiences. We specialize in professional web design, software development, wedding platforms, portfolio creation, and comprehensive business solutions.
            </p>
            <p className="text-slate-300 leading-relaxed mt-4">
              Quality, trust, and customer satisfaction are the pillars of our business. We believe in building lasting relationships with our clients through transparent communication, reliable delivery, and solutions that genuinely make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Company Info Cards */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl grid gap-8 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <div className="inline-block p-3 bg-red-500/20 rounded-lg mb-4">
              <Lightbulb className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">Company Name</h3>
            <p className="text-slate-400 mt-2">SKLASSICS TECHNOLOGIES PVT LTD</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <div className="inline-block p-3 bg-red-500/20 rounded-lg mb-4">
              <MapPin className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">Registered Office</h3>
            <p className="text-slate-400 mt-2 text-sm">
              H.no 1-3-201/34, Rajiv Enclave<br />
              Kapra, Yapral, ECIL,<br />
              Hyderabad, Secunderabad<br />
              Telangana, India — 500062
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <div className="inline-block p-3 bg-red-500/20 rounded-lg mb-4">
              <Phone className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="text-xl font-bold">Get in Touch</h3>
            <p className="text-slate-400 mt-2">
              <Mail className="inline h-4 w-4 mr-2" />
              info@sklassics.com<br />
              <Phone className="inline h-4 w-4 mr-2" />
              6305490580
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">JOURNEY</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">Our Story</h2>
          <p className="text-center text-slate-300 mb-16">From a bold idea to a trusted technology brand — here's how we got here.</p>

          <div className="space-y-12">
            {[
              {
                title: "The Beginning",
                label: "FOUNDED",
                desc: "SKLASSICS TECHNOLOGIES PVT LTD was established with a vision to deliver professional digital and business solutions that empower brands and businesses across India.",
              },
              {
                title: "Expanding Horizons",
                label: "GROWTH",
                desc: "We expanded our service offerings to include web design, wedding platforms, portfolio creation, and custom software solutions for diverse industries.",
              },
              {
                title: "Embracing Technology",
                label: "INNOVATION",
                desc: "Adopting cutting-edge technologies and modern frameworks to deliver high-performance, scalable, and visually stunning digital experiences.",
              },
              {
                title: "Trusted Partner",
                label: "TODAY",
                desc: "Today, we stand as a trusted technology partner for businesses and individuals, known for quality, innovation, and customer-centric solutions.",
              },
            ].map((milestone, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-red-500 flex items-center justify-center font-bold">{i + 1}</div>
                  {i < 3 && <div className="w-1 h-20 bg-gradient-to-b from-red-500 to-transparent mt-2"></div>}
                </div>
                <div className="pb-8">
                  <div className="text-xs font-semibold text-red-400 uppercase">{milestone.label}</div>
                  <h3 className="text-2xl font-bold mt-2">{milestone.title}</h3>
                  <p className="text-slate-400 mt-3 max-w-xl">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">PRINCIPLES</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center">Our Values</h2>
          <p className="text-center text-slate-300 mb-12">The core principles that guide every project and every relationship.</p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Innovation", icon: Lightbulb, desc: "Pushing boundaries with creative, cutting-edge digital solutions." },
              { title: "Trust", icon: Award, desc: "Building lasting relationships through transparency and reliability." },
              { title: "Quality", icon: Star, desc: "Delivering excellence in every project, every detail, every time." },
              { title: "Commitment", icon: Heart, desc: "Dedicated to your success with unwavering focus and support." },
              { title: "Transparency", icon: Eye, desc: "Open communication and honest processes you can count on." },
              { title: "Excellence", icon: Zap, desc: "Striving for the highest standards in everything we create." },
            ].map((value, i) => {
              const Icon = value.icon;
              return (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center hover:border-red-500/50 transition">
                  <Icon className="h-8 w-8 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-slate-400 mt-3 text-sm">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">ADVANTAGE</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center">Why Choose Us</h2>
          <p className="text-center text-slate-300 mb-12">What sets us apart from the rest.</p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Customer Focus", desc: "Your needs drive every decision we make." },
              { title: "Quality Solutions", desc: "Premium digital products built to perform." },
              { title: "Modern Approach", desc: "Latest technologies for future-ready results." },
              { title: "Reliable Support", desc: "Dedicated assistance throughout your journey." },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <Users className="h-6 w-6 text-red-500 mx-auto mb-4" />
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-slate-400 mt-2 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">UNIQUE</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center">What Makes Us Different</h2>
          <p className="text-center text-slate-300 mb-12">A blend of creativity, technology, and unwavering commitment to your success.</p>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-8">
              {[
                { title: "Creative Excellence", desc: "Every project is a masterpiece crafted with attention to the finest details." },
                { title: "Result-Driven", desc: "Solutions designed to deliver measurable business outcomes." },
                { title: "Partnership Approach", desc: "We work with you, not just for you — as true partners in success." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <Award className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-slate-400 mt-2">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">
                Innovation Meets <span className="text-red-500">Trust</span>
              </h3>
              <p className="text-slate-300">
                We don't just build products — we build confidence, credibility, and digital presence that lasts. Our commitment to excellence means every project is backed by innovation, strategy, and genuine care for your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Strengths */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">STRENGTHS</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Strengths</h2>
          <p className="text-slate-300 mb-12">Key pillars that define our approach and success.</p>

          <div className="grid gap-6 sm:grid-cols-4 mb-12">
            {[
              { value: "100%", label: "Customer Focus" },
              { value: "50+", label: "Creative Solutions" },
              { value: "99%", label: "Service Quality" },
              { value: "100%", label: "Business Trust" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-red-500">{stat.value}</div>
                <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">HIGHLIGHTS</div>
          <h3 className="text-3xl font-bold mb-8">Company Highlights</h3>
          <p className="text-slate-300 mb-8">Key pillars that define our approach and success.</p>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {["Professional Team", "Creative Thinking", "Client Satisfaction", "Modern Technology", "Strong Support"].map((item, i) => (
              <div key={i} className="rounded-full border border-red-500/50 bg-red-500/10 py-3 px-4 text-sm font-medium text-white hover:border-red-500 transition">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company & Workshops Gallery */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">LIFE AT SKLASSICS</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center">Our Company & Workshops</h2>
          <p className="text-center text-slate-300 mb-12">A glimpse into our office, team culture, workshops, and events that shape SKLASSICS.</p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=80",
              "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&q=80",
            ].map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden h-40 group cursor-pointer">
                <img src={img} alt={`gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Profile Showcase */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">SHOWCASE</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">Company Profile Showcase</h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=600&q=80",
            ].map((img, i) => (
              <div key={i} className="rounded-2xl border border-white/10 overflow-hidden h-64 shadow-lg hover:shadow-red-500/20 transition">
                <img src={img} alt={`project ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Identity */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f] text-center">
        <div className="mx-auto max-w-4xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">BRAND</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-8">Meet Our Identity</h2>

          <p className="text-lg text-slate-300 mb-8">
            SKLASSICS TECHNOLOGIES PVT LTD is more than a company — it's a promise of quality, a beacon of innovation, and a partner you can trust. We bring a unique blend of professionalism and warmth to every project.
          </p>

          <div className="text-4xl sm:text-5xl font-serif italic text-slate-300 mb-4">
            "Technology is best when it brings people together — and that's exactly what we strive to do."
          </div>
          <div className="text-sm text-slate-400">— SKLASSICS TECHNOLOGIES PVT LTD</div>

          <div className="mt-16">
            <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">LOCATION</div>
            <h3 className="text-4xl sm:text-5xl font-bold mb-8">Our Presence</h3>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <div className="flex items-center justify-center gap-2 text-red-500 mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <h4 className="text-2xl font-bold mb-2">Hyderabad, Telangana</h4>
              <p className="text-slate-400">
                Proudly based in the heart of India's technology hub, serving clients across the nation and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Profile */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4 text-center">OVERVIEW</div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">Business Profile</h2>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 space-y-6">
            {[
              { label: "COMPANY", value: "SKLASSICS TECHNOLOGIES PVT LTD" },
              { label: "EMAIL", value: "info@sklassics.com" },
              { label: "PHONE", value: "6305490580" },
              {
                label: "ADDRESS",
                value: "H.no 1-3-201/34, Rajiv Enclave, Kapra, Yapral, ECIL, Hyderabad, Secunderabad, Telangana, India — 500062",
              },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2">{item.label}</div>
                <div className="text-lg font-medium text-white">{item.value}</div>
              </div>
            ))}

            <div className="pt-6 border-t border-white/10">
              <div className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-4">BUSINESS SUMMARY</div>
              <p className="text-slate-300">
                SKLASSICS TECHNOLOGIES PVT LTD is a professional technology and services company offering web development, digital design, wedding platforms, portfolio solutions, and comprehensive business services. From startups to established enterprises, we partner with businesses of all sizes to create digital experiences that leave a lasting impression.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 bg-gradient-to-r from-red-500/10 to-blue-500/10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Ready to Build Something <span className="text-red-500">Amazing?</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Let's connect and explore how we can bring your vision to life with innovation, quality, and trust.
          </p>

          <div className="flex justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 px-8 py-3 rounded-full font-semibold">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/ourworks" className="inline-flex items-center gap-2 border border-red-500 hover:bg-red-500/10 px-8 py-3 rounded-full font-semibold">
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-8 sm:grid-cols-4">
          {[
            { icon: Zap, value: "50+", label: "Projects Delivered" },
            { icon: Eye, value: "30+", label: "AI Solutions" },
            { icon: Users, value: "100+", label: "Happy Clients" },
            { icon: Award, value: "5+", label: "Years Experience" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <Icon className="h-8 w-8 text-red-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-red-400">{stat.value}</div>
                <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-2xl font-bold">Stay Updated</h3>
              <p className="mt-2 text-slate-400">Subscribe for the latest projects, innovations, and industry insights.</p>
            </div>
            <div className="flex items-center gap-3">
              <input className="rounded-full bg-slate-900 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 flex-1 lg:flex-none" placeholder="Enter your email" />
              <button className="rounded-full bg-red-500 hover:bg-red-600 px-6 py-3 text-sm font-semibold text-white">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;