const cards = [

  {
    title: "EasyFindRide",
    subtitle: "Smart ride booking platform",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  },

  {
    title: "Sklassics Quiz",
    subtitle: "Online quiz and learning platform",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a",
  },

  {
    title: "AI Projects",
    subtitle: "Artificial intelligence solutions",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },

  {
    title: "Our Works",
    subtitle: "Real-world projects & applications",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
  },

  {
    title: "Website Designs",
    subtitle: "Modern UI/UX web designs",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },

  {
    title: "Tutor",
    subtitle: "Online tutoring platform",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },

  {
    title: "Workshops",
    subtitle: "Practical learning sessions",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },

  {
    title: "LMS",
    subtitle: "Learning management system",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7",
  },

  {
    title: "AI Interview",
    subtitle: "AI-powered interview platform",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
  },

  {
    title: "Wedding Websites",
    subtitle: "Premium wedding platform designs",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552",
  },

  {
    title: "Profile & Portfolio",
    subtitle: "Personal portfolio websites",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },

  {
    title: "Car Rental",
    subtitle: "Reliable car rental service",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
  },

  {
    title: "EasyFindLoan",
    subtitle: "Quick and smart loan platform",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
  },

];

function Cards() {
  return (

    <div className="grid md:grid-cols-3 gap-8 px-10 pb-24">

      {cards.map((card, index) => (

        <div
          key={index}
          className="bg-[#09111f] rounded-3xl overflow-hidden border border-gray-800 hover:-translate-y-3 hover:border-red-500 transition duration-500"
        >

          {/* Image */}
          <div className="relative">

            <img
              src={card.image}
              alt=""
              className="h-72 w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09111f] to-transparent"></div>

          </div>

          {/* Content */}
          <div className="p-8 -mt-14 relative z-10">

            <div className="bg-red-500 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6">
              🚀
            </div>

            <h2 className="text-3xl font-bold text-white">
              {card.title}
            </h2>

            <p className="text-red-500 mt-3">
              {card.subtitle}
            </p>

            <button className="mt-8 text-red-500 font-semibold hover:translate-x-2 transition">
              Explore Designs →
            </button>

          </div>

        </div>

      ))}

    </div>

  );
}

export default Cards;