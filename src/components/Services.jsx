function Services() {

  const services = [
    "AI Projects",
    "LMS",
    "Wedding Websites",
    "Portfolio",
    "Quiz App",
    "Car Rental",
  ];

  return (
    <section className="py-24 px-6 text-white">

      <div className="text-center mb-16">

        <h2 className="text-5xl font-bold">
          Our Services
        </h2>

      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {services.map((service, index) => (

          <div
            key={index}
            className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8"
          >

            <h3 className="text-3xl font-bold mb-4">
              {service}
            </h3>

            <p className="text-gray-400">
              Premium modern platform development.
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;