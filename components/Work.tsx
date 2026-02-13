const Work = () => {
  const projects = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <section
      id="work"
      className="bg-white pt-10 md:pt-16 pb-10 md:pb-16 px-6 shadow-[0_-6px_10px_rgba(0,0,0,0.05)] relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold mb-8 md:mb-10 text-slate-800 text-center">
          My Work
        </h2>

        {/* THE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {projects.map((item) => (
            <div
              key={item}
              className="group border border-slate-100 bg-slate-50 rounded-xl p-5 md:p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-32 md:h-40 bg-slate-200 rounded-lg mb-4 w-full"></div>

              <h3 className="font-bold text-base md:text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                Project Name {item}
              </h3>

              <p className="text-slate-500 text-xs md:text-sm mt-2">
                MERN Stack, Tailwind, Accessibility focus.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
