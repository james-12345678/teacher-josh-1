import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 section-narrow">
          <div className="text-center">
            <h1 className="heading-md mb-4 text-foreground">
              Empowering <span className="text-primary">Global</span> Minds
            </h1>
            <p className="text-xl text-foreground/70 mb-4 max-w-2xl mx-auto font-medium">
              Expert education for global success.
            </p>
            <p className="text-base-display text-foreground/80 mb-8 max-w-2xl mx-auto">
              Tailored academic support for IGCSE, A-Levels, and International English Proficiency. Join a classroom where Global Perspectives meet Sociology and English mastery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-sm hover:shadow-md flex items-center gap-2 group"
              >
                Book a Free Consultation <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/programs" 
                className="px-8 py-4 border border-foreground/20 text-foreground rounded-lg font-semibold hover:bg-foreground/5 transition-colors duration-200"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
