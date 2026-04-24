import { Check, BookOpen, Globe } from "lucide-react";
import { Link } from "react-router-dom";

export default function Programs() {
  return (
    <section className="section-narrow py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 md:mb-20">
        <h1 className="heading-md mb-4 text-foreground">
          Core Specializations
        </h1>
        <p className="text-lg text-foreground/60">
          Mastering Cambridge pathways and IELTS success
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cambridge Advantage Card */}
        <div className="card-hover bg-white rounded-xl border border-subtle p-8 md:p-10 text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-foreground">
            Cambridge Advantage
          </h2>
          <p className="text-xs md:text-sm text-foreground/75 mb-8 leading-relaxed">
            Deep understanding of marking schemes and command words across Checkpoint, IGCSE, and A-Levels.
          </p>

          <ul className="space-y-4 mb-10">
            <li className="flex justify-center gap-3">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <span className="text-sm text-foreground/75 font-medium">English Language mastery</span>
            </li>
            <li className="flex justify-center gap-3">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <span className="text-sm text-foreground/75 font-medium">Global Perspectives expertise</span>
            </li>
            <li className="flex justify-center gap-3">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <span className="text-sm text-foreground/75 font-medium">Sociology analysis skills</span>
            </li>
          </ul>

          <Link to="/contact" className="w-full py-3 px-4 border border-primary text-primary rounded-lg font-semibold text-sm hover:bg-primary/5 transition-colors duration-200 inline-block text-center">
            Learn More
          </Link>
        </div>

        {/* IELTS Success Card */}
        <div className="card-hover bg-white rounded-xl border border-subtle p-8 md:p-10 text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto">
            <Globe className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-foreground">
            IELTS Success
          </h2>
          <p className="text-xs md:text-sm text-foreground/75 mb-8 leading-relaxed">
            Comprehensive coaching for Academic and General Training modules targeting Band 7.0+
          </p>

          <ul className="space-y-4 mb-10">
            <li className="flex justify-center gap-3">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <span className="text-sm text-foreground/75 font-medium">Band 7.0+ strategies</span>
            </li>
            <li className="flex justify-center gap-3">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <span className="text-sm text-foreground/75 font-medium">Mock assessments</span>
            </li>
            <li className="flex justify-center gap-3">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <span className="text-sm text-foreground/75 font-medium">Vocabulary building</span>
            </li>
          </ul>

          <Link to="/contact" className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors duration-200 inline-block text-center">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
