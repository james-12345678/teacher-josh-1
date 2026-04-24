import { Check } from "lucide-react";
import { Globe } from "lucide-react";

export default function About() {
  return (
    <section className="section-narrow bg-gradient-to-b from-white via-blue-50/50 to-white py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <div className="w-full aspect-square bg-gradient-to-br from-primary/15 to-secondary/15 rounded-2xl flex items-center justify-center">
            <Globe className="w-40 h-40 text-primary/30" />
          </div>
        </div>
        <div className="order-1 md:order-2">
          <h1 className="text-xl md:text-2xl font-bold mb-6 text-foreground">
            Your Global Educator
          </h1>
          <p className="text-sm md:text-base text-foreground/85 mb-8 leading-relaxed">
            With specialized focus on the Cambridge International Curriculum, I bridge the gap between academic theory and real-world success.
          </p>

          <div className="space-y-5">
            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Proven Expertise</h3>
                <p className="text-sm text-foreground/70">Years of success navigating Checkpoint, IGCSE, and A-Level assessments</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Student-Centric</h3>
                <p className="text-sm text-foreground/70">Fostering critical thinking and analytical writing skills</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Global Impact</h3>
                <p className="text-sm text-foreground/70">Helping students gain admission to top-tier international universities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
