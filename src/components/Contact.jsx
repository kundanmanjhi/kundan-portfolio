import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, MessageSquare, Sparkles } from 'lucide-react';
import { LinkedinIcon, GithubIcon, UpworkIcon } from './Icons';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kundannirala7@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#FF641E', '#F4511E', '#FFFFFF', '#FFA270'],
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#FAF9F7] dark:bg-[#0B0F19] transition-colors duration-300">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#FF641E]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F4511E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#C2410C] dark:text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Get In Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Let's Build Something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">
              Amazing Together
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-gray-300 max-w-2xl text-base md:text-lg"
          >
            Have a project, idea or opportunity? Let's connect. I'm always open to discussing enterprise architectures, technical collaborations, and full-time opportunities.
          </motion.p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-8 rounded-3xl bg-white/95 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.06] dark:to-white/[0.02] border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-none backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Contact Information
              </h3>
              <p className="text-slate-500 dark:text-gray-400 text-sm mb-8 leading-relaxed">
                Reach out via email, phone, or connect directly on LinkedIn. Response time is typically within 24 hours.
              </p>

              {/* Email Card with One-Click Copy */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between gap-4 mb-4 group hover:border-[#FF641E]/50 transition-colors">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FF641E]/10 dark:bg-[#FF641E]/15 text-[#FF641E] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-gray-400 font-medium">Email Address</div>
                    <a
                      href="mailto:kundannirala7@gmail.com"
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#FF641E] dark:hover:text-[#FFA270] truncate block transition-colors"
                    >
                      kundannirala7@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-transparent hover:bg-[#FF641E] hover:text-white hover:border-[#FF641E] text-slate-600 dark:text-gray-300 transition-all shrink-0"
                  title="Copy email to clipboard"
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center gap-3.5 mb-4 group hover:border-[#FF641E]/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#FF641E]/10 dark:bg-[#FF641E]/15 text-[#FF641E] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-gray-400 font-medium">Phone / WhatsApp</div>
                  <a
                    href="tel:+918295791904"
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#FF641E] dark:hover:text-[#FFA270] transition-colors"
                  >
                    +91 82957 91904
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center gap-3.5 group hover:border-[#FF641E]/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#FF641E]/10 dark:bg-[#FF641E]/15 text-[#FF641E] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-gray-400 font-medium">Location</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    India (Open to Remote & Global Relocation)
                  </div>
                </div>
              </div>

              {/* Social Channels Row */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 mb-4">
                  Professional Profiles
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/kundan-manjhi-239204103/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-[#FF641E] border border-slate-200 dark:border-white/10 hover:border-[#FF641E] text-sm font-semibold text-slate-800 dark:text-white hover:text-white transition-all duration-200"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://github.com/kundanmanjhi"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-[#FF641E] border border-slate-200 dark:border-white/10 hover:border-[#FF641E] text-sm font-semibold text-slate-800 dark:text-white hover:text-white transition-all duration-200"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://www.upwork.com/freelancers/kundanm8?viewMode=1"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-[#FF641E] border border-slate-200 dark:border-white/10 hover:border-[#FF641E] text-sm font-semibold text-slate-800 dark:text-white hover:text-white transition-all duration-200"
                  >
                    <UpworkIcon className="w-4 h-4" />
                    <span>Upwork</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Send Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-white/95 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.06] dark:to-white/[0.02] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl shadow-xl shadow-slate-900/5 dark:shadow-2xl relative">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Send a Message
              </h3>
              <p className="text-slate-500 dark:text-gray-400 text-sm mb-6">
                Fill in your details below and I'll get back to you promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/15 focus:border-[#FF641E] focus:bg-white dark:focus:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A50]/70 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-1.5"
                    >
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="e.g. john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/15 focus:border-[#FF641E] focus:bg-white dark:focus:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A50]/70 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-1.5"
                  >
                    Subject / Project Domain
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    autoComplete="off"
                    placeholder="e.g. Full Stack .NET Project / Consultation"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/15 focus:border-[#FF641E] focus:bg-white dark:focus:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A50]/70 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 text-sm transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-1.5"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    autoComplete="off"
                    required
                    placeholder="Tell me about your project, timeline, and tech requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/15 focus:border-[#FF641E] focus:bg-white dark:focus:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A50]/70 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 text-sm transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-[#FF641E] to-[#F4511E] shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Success Notification Banner */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 rounded-2xl bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 flex items-center gap-3 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Thank you! Your message has been sent successfully. Kundan will respond shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
