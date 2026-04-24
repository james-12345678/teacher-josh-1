import { Users, Globe, BookOpen } from "lucide-react";

export default function WhyChoose() {
  return (
    <section className="section-narrow py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 md:mb-20">
        <h1 className="heading-md mb-4 text-foreground">
          Why Choose This Program?
        </h1>
        <p className="text-lg text-foreground/60">
          Benefits designed for your success
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-8 rounded-xl border border-subtle bg-white hover:border-primary/30 transition-colors duration-200">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Exam-Specific</h3>
          <p className="text-sm text-foreground/70">Mastery of past papers and examiner expectations</p>
        </div>

        <div className="p-8 rounded-xl border border-subtle bg-white hover:border-primary/30 transition-colors duration-200">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
            <Globe className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Global Reach</h3>
          <p className="text-sm text-foreground/70">Flexible sessions for different time zones</p>
        </div>

        <div className="p-8 rounded-xl border border-subtle bg-white hover:border-primary/30 transition-colors duration-200">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Personalized</h3>
          <p className="text-sm text-foreground/70">Bespoke study plans tailored to you</p>
        </div>
      </div>
    </section>
  );
}
