import { BookOpen, Globe, Users, ArrowRight } from "lucide-react";

export default function Resources() {
  return (
    <section className="section-narrow py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 md:mb-20">
        <h1 className="heading-md mb-4 text-foreground">
          Resources & Insights
        </h1>
        <p className="text-lg text-foreground/60">
          Latest from the classroom
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Resource 1 */}
        <div className="card-hover bg-white rounded-xl border border-subtle overflow-hidden group">
          <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 transition-colors duration-200">
            <BookOpen className="w-12 h-12 text-primary/40" />
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
              Cambridge Global Perspectives Report
            </h3>
            <p className="text-xs text-foreground/70 mb-4">
              Master the Individual Report component with strategic insights.
            </p>
            <a href="#" className="text-primary font-semibold text-xs flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
              Read More <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Resource 2 */}
        <div className="card-hover bg-white rounded-xl border border-subtle overflow-hidden group">
          <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 transition-colors duration-200">
            <Globe className="w-12 h-12 text-primary/40" />
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
              Sociology & Modern Workforce
            </h3>
            <p className="text-xs text-foreground/70 mb-4">
              Connect concepts to real-world career applications.
            </p>
            <a href="#" className="text-primary font-semibold text-xs flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
              Read More <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Resource 3 */}
        <div className="card-hover bg-white rounded-xl border border-subtle overflow-hidden group">
          <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 transition-colors duration-200">
            <Users className="w-12 h-12 text-primary/40" />
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
              IELTS Writing Task 2 Mistakes
            </h3>
            <p className="text-xs text-foreground/70 mb-4">
              Learn pitfalls and elevate your writing performance.
            </p>
            <a href="#" className="text-primary font-semibold text-xs flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
              Read More <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
