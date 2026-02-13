const About = () => {
  return (
    <section
      id="about"
      className="pt-16 md:pt-24 pb-10 flex flex-col justify-center bg-slate-50 px-6"
    >
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-slate-800">
          About Me
        </h2>

        {/* Text scaled: text-sm (mobile) -> text-lg (desktop) */}
        <div className="text-sm md:text-lg text-slate-700 leading-7 md:leading-8 max-w-3xl space-y-4 md:space-y-6">
          <p>
            I&apos;m{" "}
            <span className="font-semibold text-slate-900">Naeem Rind</span> — a
            front-end developer working with React, Next.js, and the broader
            MERN stack. My focus goes beyond making things look good. I think
            about how color influences decisions, how accessibility shapes
            trust, and how UI design either helps someone or gets in their way.
          </p>
          <p>
            I&apos;ve studied UX design and color psychology not because they
            were required, but because I noticed most interfaces fail at exactly
            those things. I build with intention.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
