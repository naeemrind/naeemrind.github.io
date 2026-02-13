const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[50vh] md:min-h-[60vh] bg-slate-100 flex flex-col justify-center pt-28 md:pt-36 pb-10 md:pb-20 px-6"
    >
      <div className="max-w-4xl mx-auto w-full">
        <div className="max-w-2xl">
          {/* Scaled text: text-3xl on mobile -> text-5xl on desktop */}
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4 md:mb-6">
            Hi, I am Naeem.
          </h1>
          {/* Scaled text: text-base (approx 0.8x of xl) -> text-2xl on desktop */}
          <p className="text-base md:text-2xl text-slate-600 leading-relaxed">
            I am a Front-end developer working across the{" "}
            <span className="font-semibold text-blue-600">MERN stack</span> —
            obsessed with how color and accessibility shape experience.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
