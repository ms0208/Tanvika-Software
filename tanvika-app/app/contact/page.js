
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import HeroImage from "../components/hero-image";
import { apiRequest, submitContactEnquiry } from "../../lib/api";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  GitBranch,
  Share2,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Have a question or project in mind?",
    value: "hello@tanvikasoftware.com",
    href: "mailto:hello@tanvikasoftware.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Let's discuss your next big idea.",
    value: "+91 9911169001",
    href: "tel:+919911169001",
  },
  {
    icon: MapPin,
    title: "Our Location",
    description: "Working with businesses worldwide.",
    value: "India",
    href: "#",
  },
];

export default function ContactPage() {
  const [contactInfo, setContactInfo] = useState(null);
  const [contactInfoError, setContactInfoError] = useState("");
  const [serviceOptions, setServiceOptions] = useState([]);
  const [serviceLoading, setServiceLoading] = useState(true);
  const [serviceLoadError, setServiceLoadError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    apiRequest("/contact-info")
      .then((data) => setContactInfo(data.contactInfo))
      .catch((error) => setContactInfoError(error instanceof Error ? error.message : "Contact information could not be loaded."));
    apiRequest("/services")
      .then((data) => setServiceOptions(Array.isArray(data.items) ? data.items : []))
      .catch((error) => setServiceLoadError(error instanceof Error ? error.message : "Services could not be loaded."))
      .finally(() => setServiceLoading(false));
  }, []);

  const displayedContactDetails = contactDetails.map((item) => {
    if (item.title === "Email Us" && contactInfo?.email) {
      return { ...item, value: contactInfo.email, href: `mailto:${contactInfo.email}` };
    }
    if (item.title === "Call Us" && contactInfo?.phone) {
      return { ...item, value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^\d+]/g, "")}` };
    }
    if (item.title === "Our Location" && contactInfo?.address) {
      return { ...item, value: contactInfo.address, href: "#" };
    }
    return item;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      await submitContactEnquiry(formData);

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        companyName: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your enquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="overflow-hidden bg-[#f8faff] text-slate-900">

      {/* HERO SECTION */}
      <section className="dark-dynamic relative isolate overflow-hidden bg-[#07152f] px-5 py-16 text-white sm:px-8 lg:px-10 lg:py-20">

        {/* Background decoration */}
        <div className="absolute -left-40 top-5 -z-10 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-400/20 blur-[120px]" />

        <div className="absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-4xl text-center lg:text-left">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-200">
              <Sparkles size={16} />
              LET&apos;S BUILD SOMETHING GREAT
            </div>

            <h1 className="text-[34px] font-bold leading-[1.1] tracking-tight sm:text-[38px] lg:text-[40px]">
              Let&apos;s Start a
              <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-white bg-clip-text text-transparent">
                Conversation.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-slate-300 lg:mx-0">
              Have an idea, a challenge, or a project in mind? Let&apos;s connect
              and turn your vision into a powerful digital solution.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[13px] font-bold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-500"
              >
                Start Your Project
                <ArrowUpRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact-details"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-[13px] font-bold text-white backdrop-blur transition-colors hover:border-cyan-300/50 hover:bg-white/10"
              >
                Explore Contact Details
                <ArrowRight size={19} />
              </a>
            </div>
          </div>

            <HeroImage
              src="/images/heroes/contact-meeting.webp"
              alt="Business professionals discussing a project during an office meeting"
            />
          </div>

          {/* Hero bottom stats */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-4 border-t border-white/10 pt-6">

            <div className="text-center">
              <div className="text-[26px] font-bold text-white">24/7</div>
              <p className="mt-2 text-[15px] text-slate-400">Online Enquiries</p>
            </div>

            <div className="text-center">
              <div className="text-[26px] font-bold text-white">Global</div>
              <p className="mt-2 text-[15px] text-slate-400">Client Collaboration</p>
            </div>

            <div className="text-center">
              <div className="text-[26px] font-bold text-white">Fast</div>
              <p className="mt-2 text-[15px] text-slate-400">Response & Support</p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section
        id="contact-form"
        className="relative px-5 py-12 sm:px-8 lg:px-10 lg:py-14"
      >
        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="mx-auto mb-9 max-w-3xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3 text-xs font-bold tracking-[0.2em] text-blue-600">
              <span className="h-[2px] w-9 bg-blue-600" />
              GET IN TOUCH
            </div>

            <h2 className="text-[30px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[34px] lg:text-[38px]">
              Tell Us About <span className="text-blue-600">Your Project.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-8 text-slate-500">
              <span className="font-bold text-sky-600">Transform your ideas</span>{" "}
              into <span className="font-bold text-blue-700">scalable digital solutions</span>.
              {" "}Tell us about your goals, and our experts will shape the{" "}
              <span className="font-bold text-sky-700">right technology strategy</span>{" "}
              for <span className="font-bold text-[#102e60]">measurable business impact</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(280px,0.72fr)_minmax(0,1.28fr)] lg:gap-8">

            {/* LEFT CONTACT INFORMATION */}
            <aside id="contact-details" className="overflow-hidden rounded-xl bg-[#07152f] p-5 text-white shadow-xl shadow-slate-900/10 sm:p-6">

              <div className="border-b border-white/10 pb-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Contact information</p>
                <h3 className="mt-2 text-[20px] font-bold">Let&apos;s connect</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Choose the channel that works best for you.
                </p>
              </div>

              <div className="divide-y divide-white/10">
                {displayedContactDetails.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={index}
                      href={item.href}
                      className="group flex items-start gap-4 py-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-cyan-300">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-white">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          {item.description}
                        </p>

                        <p className="mt-2 break-words text-sm font-semibold text-cyan-200">
                          {item.value}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="mt-1 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300"
                      />
                    </a>
                  );
                })}
              </div>
              {contactInfoError && (
                <p role="status" className="mt-3 text-xs text-slate-400">
                  Live contact details are unavailable. Showing the current contact information.
                </p>
              )}

              {/* Working hours */}
              <div className="mt-2 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-cyan-300">
                    <Clock3 size={18} />
                  </div>
                  <h4 className="text-sm font-bold">Working Hours</h4>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3 border-b border-white/10 pb-3 text-xs">
                  <span className="text-slate-400">Monday – Friday</span>
                  <span className="text-right font-semibold text-white">{contactInfo?.businessHours || "Business Hours"}</span>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Saturday – Sunday</span>
                  <span className="font-semibold text-cyan-300">
                    By Appointment
                  </span>
                </div>

                {!contactInfo?.businessHours && (
                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    Contact us to confirm our current availability.
                  </p>
                )}
              </div>

              {/* Social links */}
              <div className="mt-5">
                <h4 className="mb-3 text-xs font-bold text-slate-300">
                  Connect With Us
                </h4>

                <div className="flex gap-3">
                  <a
                    href={contactInfo?.socialLinks?.linkedin || "#"}
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-cyan-300/40 hover:text-cyan-300"
                  >
                    <Share2 size={20} />
                  </a>

                  <a
                    href={contactInfo?.socialLinks?.github || "#"}
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-cyan-300/40 hover:text-cyan-300"
                  >
                    <GitBranch size={20} />
                  </a>

                  <a
                    href="mailto:hello@tanvikasoftware.com"
                    aria-label="Email"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-cyan-300/40 hover:text-cyan-300"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>

            </aside>

            {/* RIGHT CONTACT FORM */}
            <div className="relative">

              <div className="absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full bg-blue-100 blur-3xl" />

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-200/60 sm:p-6">

                <div className="mb-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md shadow-blue-600/20">
                    <MessageSquare size={20} />
                  </div>

                  <h3 className="text-[22px] font-bold tracking-tight text-slate-900">
                    Send Us a Message
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Fill out the form below and tell us what you&apos;re looking
                    to build.
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-center">
                    <CheckCircle2
                      size={52}
                      className="mx-auto text-green-600"
                    />

                    <h4 className="mt-5 text-[22px] font-bold text-slate-900">
                      Thank You!
                    </h4>

                    <p className="mt-3 leading-7 text-slate-600">
                      Your enquiry has been received. Our team will be in touch soon.
                    </p>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                          Full Name *
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          required
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                          Email Address *
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                          Phone Number *
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          required
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                          Company Name (optional)
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          maxLength={150}
                          placeholder="Your company"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                          Service Required *
                        </label>

                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                        >
                          <option value="">Select a service</option>

                          {serviceOptions.map((service) => (
                            <option key={service._id} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                          <option value="Other">Other / Not sure</option>
                        </select>
                        {serviceLoadError && (
                          <p role="status" className="mt-2 text-xs text-slate-500">
                            Service list unavailable; you can still choose Other.
                          </p>
                        )}
                        {serviceLoading && <p className="mt-2 text-xs text-slate-500">Loading services...</p>}
                      </div>

                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Estimated Project Budget
                      </label>

                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                      >
                        <option value="">Select your budget</option>
                        <option value="Below ₹25,000">Below ₹25,000</option>
                        <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                        <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                        <option value="₹1,00,000 – ₹5,00,000">₹1,00,000 – ₹5,00,000</option>
                        <option value="Above ₹5,00,000">Above ₹5,00,000</option>
                        <option value="Not decided yet">Not decided yet</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Tell Us About Your Project *
                      </label>

                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        required
                        placeholder="Describe your project, goals, requirements, and expectations..."
                        className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700"
                    >
                      {submitting ? "Sending..." : "Submit Your Enquiry"}
                      <Send
                        size={19}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </button>

                    {submitError && (
                      <p role="alert" className="text-center text-sm font-medium text-red-600">
                        {submitError}
                      </p>
                    )}

                    <p className="text-center text-xs leading-6 text-slate-400">
                      By submitting this form, you agree to be contacted
                      regarding your enquiry.
                    </p>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 pb-16 sm:px-8 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 px-6 py-12 text-center text-white sm:px-10 lg:py-14">

          <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -right-16 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative z-10 mx-auto max-w-3xl">

            <div className="mx-auto mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              <Globe2 size={28} />
            </div>

            <h2 className="text-[30px] font-bold leading-tight tracking-tight sm:text-[34px] lg:text-[38px]">
              Have a Vision?
              <span className="mt-2 block text-blue-100">
                Let&apos;s Make It Real.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-8 text-blue-50">
              Great digital experiences begin with a conversation.
              Let&apos;s create something meaningful together.
            </p>

            <Link
              href="/services"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
            >
              Explore Our Services
              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}
