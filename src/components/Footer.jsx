function Footer() {
  return (
    <footer className="bg-[#020817] text-white pt-20 pb-10 px-6">

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">

        <div className="bg-[#081225] border border-gray-800 rounded-3xl p-8 text-center hover:border-red-500 duration-300">
          <div className="text-4xl mb-4">⚡</div>
          <h2 className="text-5xl font-bold">50+</h2>
          <p className="text-gray-400 mt-2">Projects Delivered</p>
        </div>

        <div className="bg-[#081225] border border-gray-800 rounded-3xl p-8 text-center hover:border-red-500 duration-300">
          <div className="text-4xl mb-4">🧠</div>
          <h2 className="text-5xl font-bold">30+</h2>
          <p className="text-gray-400 mt-2">AI Solutions</p>
        </div>

        <div className="bg-[#081225] border border-gray-800 rounded-3xl p-8 text-center hover:border-red-500 duration-300">
          <div className="text-4xl mb-4">👥</div>
          <h2 className="text-5xl font-bold">100+</h2>
          <p className="text-gray-400 mt-2">Happy Clients</p>
        </div>

        <div className="bg-[#081225] border border-gray-800 rounded-3xl p-8 text-center hover:border-red-500 duration-300">
          <div className="text-4xl mb-4">🏆</div>
          <h2 className="text-5xl font-bold">5+</h2>
          <p className="text-gray-400 mt-2">Years Experience</p>
        </div>

      </div>

      {/* Subscribe Box */}
      <div className="max-w-7xl mx-auto mt-20 bg-gradient-to-r from-[#22030d] to-[#081225] border border-red-500/20 rounded-[40px] p-10 md:p-16">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>

            <p className="text-red-400 uppercase tracking-widest mb-4">
              ✦ Stay Updated
            </p>

            <h2 className="text-5xl font-bold leading-tight">
              Get Exclusive Updates
            </h2>

            <p className="text-gray-400 mt-5 text-lg leading-8">
              Subscribe for the latest projects,
              AI innovations and platform updates.
            </p>

          </div>

          <div>

            <div className="flex flex-col md:flex-row gap-4">

              <input
                type="email"
                placeholder="Enter your email"
                className="bg-[#0f172a] border border-gray-700 rounded-2xl px-6 py-4 w-full outline-none"
              />

              <button className="bg-red-500 hover:bg-red-600 duration-300 px-8 py-4 rounded-2xl font-semibold">
                Subscribe →
              </button>

            </div>

            <p className="text-gray-500 mt-4 text-sm">
              No spam. Unsubscribe anytime.
            </p>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto mt-24 grid md:grid-cols-4 gap-12">

        {/* Logo */}
        <div>

          <h1 className="text-5xl font-bold">
            SKLASSICS
          </h1>

          <p className="text-gray-400 mt-6 leading-8">
            Your one-stop destination for cutting-edge AI projects,
            stunning web designs and premium digital platforms.
          </p>

        </div>

        {/* Explore */}
        <div>

          <h3 className="text-red-400 text-xl font-semibold mb-6">
            EXPLORE
          </h3>

          <ul className="space-y-4 text-gray-400">
            <li>Home</li>
            <li>Wedding Sites</li>
            <li>Web Designs</li>
            <li>AI Projects</li>
          </ul>

        </div>

        {/* Company */}
        <div>

          <h3 className="text-red-400 text-xl font-semibold mb-6">
            COMPANY
          </h3>

          <ul className="space-y-4 text-gray-400">
            <li>About Us</li>
            <li>Our Works</li>
            <li>Profiles</li>
            <li>Contact</li>
          </ul>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-red-400 text-xl font-semibold mb-6">
            GET IN TOUCH
          </h3>

          <ul className="space-y-5 text-gray-400">
            <li>📧 info@sklassics.com</li>
            <li>📞 +91 9392732341</li>
            <li>📍 Hyderabad, India</li>
          </ul>

        </div>

      </div>

    </footer>
  );
}

export default Footer;