import { Star, Mail, Phone, Globe } from "lucide-react";
import { FormEvent } from "react";

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission here
  };

  return (
    <>
      {/* Booking Form Section */}
      <section className="section-narrow py-8 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="heading-md mb-4 text-foreground">
            Ready to Begin?
          </h1>
          <p className="text-lg text-foreground/60">
            Whether you're a local student or international applicant, let's build your path to success.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-subtle shadow-sm p-8 md:p-12">
          <h2 className="font-semibold text-lg text-foreground mb-8">Book Your <span className="text-primary">Consultation</span></h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-primary/80 mb-2 uppercase tracking-wider">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-white placeholder:text-foreground/40"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-primary/80 mb-2 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-white placeholder:text-foreground/40"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-primary/80 mb-2 uppercase tracking-wider">
                Phone (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-white placeholder:text-foreground/40"
                placeholder="+1 (234) 567-8900"
              />
            </div>

            <div>
              <label htmlFor="interest" className="block text-xs font-semibold text-primary/80 mb-2 uppercase tracking-wider">
                Program Interest
              </label>
              <select
                id="interest"
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-white"
                required
              >
                <option>Select a program</option>
                <option>Cambridge Pathway</option>
                <option>IELTS Preparation</option>
                <option>English Language</option>
                <option>Sociology</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-primary/80 mb-2 uppercase tracking-wider">
                Message (Optional)
              </label>
              <textarea
                id="message"
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm bg-white placeholder:text-foreground/40"
                placeholder="Tell us about your goals..."
                rows={4}
              />
            </div>

            <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200 text-sm mt-2 shadow-sm hover:shadow-md">
              Secure Your <span className="font-bold">Spot</span> Today
            </button>
          </form>
          <p className="text-xs text-foreground/60 mt-6 text-center">
            We typically respond within 24 hours.
          </p>

          {/* Contact Info Below Form */}
          <div className="border-t border-subtle mt-10 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Mail className="w-6 h-6 text-primary mb-3" />
                <a href="mailto:info@teacherjosh.com" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
                  info@teacherjosh.com
                </a>
              </div>

              <div className="flex flex-col items-center">
                <Phone className="w-6 h-6 text-primary mb-3" />
                <a href="tel:0726246829" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
                  0726246829
                </a>
              </div>

              <div className="flex flex-col items-center">
                <Globe className="w-6 h-6 text-primary mb-3" />
                <p className="text-foreground font-medium text-sm">
                  Online Globally
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-narrow bg-gradient-to-b from-white via-blue-50/50 to-white py-12 md:py-16 px-4 sm:px-6 lg:px-8">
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
    </>
  );
}
