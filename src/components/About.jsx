function About() {
  return (
    <section className="py-24 px-6 text-white">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt=""
          className="rounded-3xl"
        />

        <div>

          <h2 className="text-5xl font-bold mb-6">
            About Us
          </h2>

          <p className="text-gray-400 leading-8">
            We build premium websites,
            AI projects, LMS systems,
            wedding websites and portfolio platforms.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;