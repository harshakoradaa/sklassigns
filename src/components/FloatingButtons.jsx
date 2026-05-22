function FloatingButtons() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (

    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

      {/* Red Button */}
      <button
        onClick={scrollToTop}
        className="w-14 h-14 rounded-full bg-red-500 text-white text-2xl shadow-lg hover:bg-red-600 duration-300"
      >
        ↑
      </button>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919392732341"
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 rounded-full bg-green-500 text-white text-2xl flex items-center justify-center shadow-lg hover:bg-green-600 duration-300"
      >
        💬
      </a>

    </div>

  );
}

export default FloatingButtons;