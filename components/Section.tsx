import { ReactNode } from "react";

interface SectionProps {
  id: string;
  title?: string; // Made title optional just in case
  children: ReactNode;
  className?: string;
}

const Section = ({ id, title, children, className = "" }: SectionProps) => {
  return (
    // Removed 'min-h-screen'. Added 'pt-24' so content is never hidden behind the fixed Navbar
    <section
      id={id}
      className={`pt-24 pb-10 flex flex-col justify-center ${className}`}
    >
      <div className="max-w-4xl mx-auto w-full px-6">
        {/* Only render title if it exists */}
        {title && (
          <h2 className="text-4xl font-bold mb-8 text-slate-800">{title}</h2>
        )}
        <div>{children}</div>
      </div>
    </section>
  );
};

export default Section;
