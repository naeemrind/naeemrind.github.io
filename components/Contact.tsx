const Contact = () => {
  return (
    <section
      id="contact"
      className="pt-16 md:pt-24 pb-10 flex flex-col justify-center bg-white mb-60 md:mb-60 px-6"
    >
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-slate-800">
          Contact
        </h2>

        <p className="text-sm md:text-lg text-slate-600 mb-6">
          Interested in discussing UX, accessibility, or a new project?
        </p>

        <a
          href="mailto:naeem@example.com"
          className="inline-block px-6 py-2 md:px-8 md:py-3 bg-slate-900 text-white text-sm md:text-base font-medium rounded-lg hover:bg-blue-600 transition"
        >
          Email Me
        </a>
      </div>
    </section>
  );
};

export default Contact;
