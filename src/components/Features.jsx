function Features() {
  return (

    <div className="bg-[#020817] text-white px-10 py-24">

      {/* Top Heading */}
      <div className="text-center mb-20">

        <p className="text-red-500 uppercase tracking-widest mb-4">
          Why Sklassics
        </p>

        <h1 className="text-6xl font-bold mb-6">
          Premium Designs, Every Category
        </h1>

        <p className="text-gray-400 text-xl max-w-3xl mx-auto">
          We craft pixel-perfect, high-performance websites tailored
          to your industry and audience.
        </p>

      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-4 gap-8 mb-24">

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center hover:border-red-500 transition">

          <div className="bg-red-500/20 text-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">
            1
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Custom Designs
          </h2>

          <p className="text-gray-400">
            Every project is uniquely crafted with premium quality.
          </p>

        </div>

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center hover:border-red-500 transition">

          <div className="bg-red-500/20 text-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">
            2
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Mobile First
          </h2>

          <p className="text-gray-400">
            Responsive websites that work perfectly on all devices.
          </p>

        </div>

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center hover:border-red-500 transition">

          <div className="bg-red-500/20 text-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">
            3
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Fast & Optimized
          </h2>

          <p className="text-gray-400">
            High-speed modern websites with best performance.
          </p>

        </div>

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center hover:border-red-500 transition">

          <div className="bg-red-500/20 text-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">
            4
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Ongoing Support
          </h2>

          <p className="text-gray-400">
            We provide continuous support and updates after launch.
          </p>

        </div>

      </div>

      {/* Contact Banner */}
      <div className="bg-gradient-to-r from-[#140b16] to-[#09111f] rounded-[40px] py-24 text-center mb-20">

        <h1 className="text-6xl font-bold mb-6">
          Can't Find What You Need?
        </h1>

        <p className="text-gray-400 text-xl mb-10 max-w-3xl mx-auto">
          We build custom websites for every industry. Contact us
          and discuss your project.
        </p>

        <button className="bg-red-500 hover:bg-red-600 px-10 py-4 rounded-full text-xl font-semibold transition">
          Contact Us →
        </button>

      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-8">

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-3">
            50+
          </h1>
          <p className="text-gray-400">
            Projects Delivered
          </p>
        </div>

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-3">
            30+
          </h1>
          <p className="text-gray-400">
            AI Solutions
          </p>
        </div>

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-3">
            100+
          </h1>
          <p className="text-gray-400">
            Happy Clients
          </p>
        </div>

        <div className="bg-[#09111f] border border-gray-800 rounded-3xl p-10 text-center">
          <h1 className="text-5xl font-bold text-white mb-3">
            5+
          </h1>
          <p className="text-gray-400">
            Years Experience
          </p>
        </div>

      </div>

    </div>
  );
}

export default Features;