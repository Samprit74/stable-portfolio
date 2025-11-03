import { Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-background to-background/80 stripe-sm"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute top-20 left-20 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-20 right-10 text-2xl text-foreground/15">- - - - - -</div>
        <div className="absolute bottom-20 right-20 text-2xl text-foreground/15">- - - - - -</div>
      </div>

      {/* Animated background blurs */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-cyan rounded-full mix-blend-multiply opacity-3 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-20 w-80 h-80 bg-neon-magenta rounded-full mix-blend-multiply opacity-3 blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center animate-slide-in-up">
          <h2 className="text-5xl sm:text-6xl font-black font-orbitron tracking-tight mb-4">
            GET IN TOUCH
          </h2>
          <div className="flex justify-center mb-6">
            <div className="h-1 w-40 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full" />
          </div>
          <p className="text-foreground/70 font-poppins text-lg">
            Let's create something amazing together
          </p>
        </div>

        {/* Contact Form */}
        <div className="animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="glass p-8 sm:p-12 border-2 border-neon-cyan/30 hover:border-neon-cyan/50 smooth-transition-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-rajdhani font-semibold text-foreground/80 uppercase tracking-wider"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/30 smooth-transition font-poppins"
                  placeholder="Your name"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-rajdhani font-semibold text-foreground/80 uppercase tracking-wider"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/30 smooth-transition font-poppins"
                  placeholder="your@email.com"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-rajdhani font-semibold text-foreground/80 uppercase tracking-wider"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/30 smooth-transition font-poppins resize-none"
                  placeholder="Your message here..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full relative group mt-8 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-magenta opacity-0 group-hover:opacity-20 smooth-transition rounded-lg" />
                <div
                  className={`relative px-8 py-4 flex items-center justify-center gap-2 font-rajdhani font-bold rounded-lg border-2 border-neon-cyan/50 group-hover:border-neon-cyan text-foreground group-hover:text-neon-cyan smooth-transition ${
                    isSubmitting
                      ? "bg-neon-cyan/20 cursor-not-allowed"
                      : "bg-white/5 group-hover:bg-neon-cyan/10"
                  }`}
                >
                  <span className="uppercase text-sm sm:text-base">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </span>
                  <Send
                    className={`w-5 h-5 smooth-transition ${
                      isSubmitting
                        ? "animate-spin"
                        : "group-hover:translate-x-1 group-hover:-translate-y-1"
                    }`}
                  />
                </div>
              </button>
            </form>
          </div>
        </div>

        {/* Form Instructions */}
        <p className="text-center text-xs sm:text-sm text-foreground/50 font-rajdhani mt-8">
          This is a demo form. Connect it to your email service (EmailJS, Formspree, etc) to receive messages.
        </p>
      </div>
    </section>
  );
}
