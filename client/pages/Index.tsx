import Layout from "@/components/Layout";
import { ArrowRight, Check, Star, BookOpen, Globe, Users } from "lucide-react";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-0 pb-12 md:pt-0 md:pb-16 bg-white">
        <div className="section-container section-narrow">
          <div className="text-center">
            <h1 className="heading-lg mb-6 text-foreground">
              Empowering Global Minds
            </h1>
            <p className="text-xl text-foreground/70 mb-6 max-w-2xl mx-auto font-medium">
              Expert Cambridge & IELTS Tuition
            </p>
            <p className="text-base-display text-foreground/60 mb-12 max-w-2xl mx-auto">
              Tailored academic support for IGCSE, A-Levels, and International English Proficiency. Join a classroom where Global Perspectives meet Sociology and English mastery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#contact" className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-sm hover:shadow-md flex items-center gap-2 group">
                Book a Free Consultation <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#specializations" className="px-8 py-4 border border-foreground/20 text-foreground rounded-lg font-semibold hover:bg-foreground/5 transition-colors duration-200">
                Explore Courses
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-container section-narrow bg-gradient-to-b from-white via-blue-50/50 to-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="w-full aspect-square bg-gradient-to-br from-primary/15 to-secondary/15 rounded-2xl flex items-center justify-center">
              <Globe className="w-40 h-40 text-primary/30" />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="heading-md mb-6 text-foreground">
              Your Global Educator
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              With specialized focus on the Cambridge International Curriculum, I bridge the gap between academic theory and real-world success.
            </p>

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Proven Expertise</h3>
                  <p className="text-sm text-foreground/70">Years of success navigating Checkpoint, IGCSE, and A-Level assessments</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Student-Centric</h3>
                  <p className="text-sm text-foreground/70">Fostering critical thinking and analytical writing skills</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-secondary" />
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

      {/* Specializations Section */}
      <section id="specializations" className="section-container section-narrow">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="heading-md mb-4 text-foreground">
            Core Specializations
          </h2>
          <p className="text-lg text-foreground/60">
            Mastering Cambridge pathways and IELTS success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cambridge Advantage Card */}
          <div className="card-hover bg-white rounded-xl border border-subtle p-8 md:p-10">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="heading-sm mb-4 text-foreground">
              Cambridge Advantage
            </h3>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              Deep understanding of marking schemes and command words across Checkpoint, IGCSE, and A-Levels.
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/70">English Language mastery</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/70">Global Perspectives expertise</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/70">Sociology analysis skills</span>
              </li>
            </ul>

            <button className="w-full py-2.5 px-4 border border-primary text-primary rounded-lg font-semibold text-sm hover:bg-primary/5 transition-colors duration-200">
              Learn More
            </button>
          </div>

          {/* IELTS Success Card */}
          <div className="card-hover bg-white rounded-xl border border-subtle p-8 md:p-10">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="heading-sm mb-4 text-foreground">
              IELTS Success
            </h3>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              Comprehensive coaching for Academic and General Training modules targeting Band 7.0+
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/70">Band 7.0+ strategies</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/70">Mock assessments</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/70">Vocabulary building</span>
              </li>
            </ul>

            <button className="w-full py-2.5 px-4 bg-secondary text-white rounded-lg font-semibold text-sm hover:bg-secondary/90 transition-colors duration-200">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section id="why-choose" className="section-container section-narrow">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="heading-md mb-4 text-foreground">
            Why Choose This Program?
          </h2>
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

          <div className="p-8 rounded-xl border border-subtle bg-white hover:border-secondary/30 transition-colors duration-200">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Global Reach</h3>
            <p className="text-sm text-foreground/70">Flexible sessions for different time zones</p>
          </div>

          <div className="p-8 rounded-xl border border-subtle bg-white hover:border-blue-500/30 transition-colors duration-200">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Personalized</h3>
            <p className="text-sm text-foreground/70">Bespoke study plans tailored to you</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-container section-narrow bg-gradient-to-b from-white via-blue-50/50 to-white">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="heading-md mb-4 text-foreground">
            Success Stories
          </h2>
          <p className="text-lg text-foreground/60">
            Hear from students who achieved their goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Testimonial 1 */}
          <div className="card-hover bg-white rounded-xl p-8 border border-subtle">
            <div className="flex gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-foreground/80 mb-6 leading-relaxed italic">
              "Moved from a C to an A in A-Level Sociology. The deep dives into Global Perspectives really helped in university interviews."
            </p>
            <div>
              <p className="font-semibold text-foreground text-sm">Parent of International Student</p>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="card-hover bg-white rounded-xl p-8 border border-subtle">
            <div className="flex gap-1 mb-5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-foreground/80 mb-6 leading-relaxed italic">
              "Achieved an 8.0 on IELTS and secured my visa for Canada with confidence. Life-changing experience."
            </p>
            <div>
              <p className="font-semibold text-foreground text-sm">IELTS Graduate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="section-container section-narrow">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="heading-md mb-4 text-foreground">
            Resources & Insights
          </h2>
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
            <div className="h-32 bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center group-hover:from-secondary/30 transition-colors duration-200">
              <Globe className="w-12 h-12 text-secondary/40" />
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-200">
                Sociology & Modern Workforce
              </h3>
              <p className="text-xs text-foreground/70 mb-4">
                Connect concepts to real-world career applications.
              </p>
              <a href="#" className="text-secondary font-semibold text-xs flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                Read More <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Resource 3 */}
          <div className="card-hover bg-white rounded-xl border border-subtle overflow-hidden group">
            <div className="h-32 bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center group-hover:from-blue-500/30 transition-colors duration-200">
              <Users className="w-12 h-12 text-blue-500/40" />
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-blue-500 transition-colors duration-200">
                IELTS Writing Task 2 Mistakes
              </h3>
              <p className="text-xs text-foreground/70 mb-4">
                Learn pitfalls and elevate your writing performance.
              </p>
              <a href="#" className="text-blue-500 font-semibold text-xs flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                Read More <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact" className="section-container section-narrow">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="heading-md mb-4 text-foreground">
            Ready to Begin?
          </h2>
          <p className="text-lg text-foreground/60">
            Whether you're a local student or international applicant, let's build your path to success.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-subtle shadow-sm p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-2">Email</p>
                <a href="mailto:contact@teacherjosh.com" className="text-lg font-semibold text-primary hover:text-primary/80 transition-colors">
                  contact@teacherjosh.com
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-2">Phone</p>
                <a href="tel:+1234567890" className="text-lg font-semibold text-primary hover:text-primary/80 transition-colors">
                  +1 (234) 567-8900
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-2">Location</p>
                <p className="text-lg font-semibold text-foreground">
                  Online Globally
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-4">Connect</p>
                <div className="flex gap-4">
                  <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-xs font-bold">
                    in
                  </a>
                  <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm">
                    📷
                  </a>
                  <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm">
                    💬
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Booking Form */}
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-6">Book Your Consultation</h3>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-foreground/70 mb-2 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2.5 border border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-foreground/2"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-foreground/70 mb-2 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2.5 border border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-foreground/2"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-xs font-semibold text-foreground/70 mb-2 uppercase tracking-wider">
                    Program Interest
                  </label>
                  <select
                    id="interest"
                    className="w-full px-4 py-2.5 border border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-foreground/2"
                  >
                    <option>Select a program</option>
                    <option>Cambridge Pathway</option>
                    <option>IELTS Preparation</option>
                    <option>English Language</option>
                    <option>Sociology</option>
                    <option>Other</option>
                  </select>
                </div>

                <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 mt-6 text-sm">
                  Secure Your Spot Today
                </button>
              </form>
              <p className="text-xs text-foreground/60 mt-4">
                We typically respond within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
