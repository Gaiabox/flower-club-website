"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { track, inquiryDiscoverySource } from "@/lib/analytics";
import gsap from "gsap";

import { SERVICES as projectTypes, BUDGETS as budgetRanges } from "@/lib/inquiry-options";

const inquiryTypes: Record<string, string> = {
  brand: "Brand Identity",
  website: "Website",
  marketing: "Marketing & Search",
  content: "Content & Experiences",
  automation: "Business Automation",
  audit: "Automation Audit",
};

export default function ContactPage() {
  const started = useRef(false);
  const [website, setWebsite] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    projectType: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  // Arrivals from audit CTAs get the form pre-selected (?type=audit)
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && inquiryTypes[type]) {
      setFormData((f) => ({ ...f, projectType: inquiryTypes[type] }));
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact-header", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
      });

      gsap.from(".contact-form", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.5,
      });

      gsap.from(".contact-info", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.7,
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    track("project_inquiry_submit", { source: "contact" });

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website, source: "contact", discoverySource: inquiryDiscoverySource() }),
      });
      if (res.ok) {
        setStatus("sent");
        track("project_inquiry_success", { source: "contact" });
        setFormData({
          name: "",
          email: "",
          company: "",
          budget: "",
          projectType: "",
          message: "",
        });
      } else {
        setStatus("error");
        track("project_inquiry_error", { source: "contact" });
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="sketchbook-bg relative min-h-screen pt-32 pb-24">
      <div className="section-padding max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left, Header + Info */}
          <div className="lg:col-span-5">
            <div className="contact-header mb-12">
              <p className="label mb-4">Contact</p>
              <h1 className="text-display-lg text-navy font-bold mb-6">
                Let&apos;s build your next chapter.
              </h1>
              <p className="text-navy/85 text-xl leading-relaxed">
                Tell us about your business, what you want to create, and when
                you need it. We will review your inquiry and follow up to
                discuss the scope, budget, and next steps.
              </p>
            </div>

            <div className="contact-info space-y-8">
              <div>
                <p className="label mb-2">Based In</p>
                <p className="text-navy/85">Charlotte, NC</p>
              </div>

              <div>
                <p className="label mb-2">What Happens Next</p>
                <p className="text-navy/85">
                  A conversation about your project
                </p>
              </div>
            </div>
          </div>

          {/* Right, Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="contact-form space-y-6"
              onFocusCapture={() => {
                if (!started.current) {
                  started.current = true;
                  track("project_inquiry_start", { source: "contact" });
                }
              }}
            >
              <div className="hidden" aria-hidden="true">
                <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              </div>
              {/* Name */}
              <div>
                <label htmlFor="name" className="label mb-2 block">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-transparent border-b-2 border-navy/50 py-3 text-navy focus:border-red outline-none transition-colors text-lg placeholder:text-navy/85"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="label mb-2 block">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b-2 border-navy/50 py-3 text-navy focus:border-red outline-none transition-colors text-lg placeholder:text-navy/85"
                  placeholder="you@business.com"
                />
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="label mb-2 block">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full bg-transparent border-b-2 border-navy/50 py-3 text-navy focus:border-red outline-none transition-colors text-lg placeholder:text-navy/85"
                  placeholder="Company or brand name"
                />
              </div>

              {/* Project Type */}
              <div>
                <label htmlFor="projectType" className="label mb-2 block">
                  Project Type *
                </label>
                <select
                  required
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={(e) =>
                    setFormData({ ...formData, projectType: e.target.value })
                  }
                  className="w-full bg-transparent border-b-2 border-navy/50 py-3 text-navy focus:border-red outline-none transition-colors text-lg appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    What do you need help with?
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Range */}
              <div>
                <label htmlFor="budget" className="label mb-2 block">
                  Budget Range
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="w-full bg-transparent border-b-2 border-navy/50 py-3 text-navy focus:border-red outline-none transition-colors text-lg appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="label mb-2 block">
                  Tell Us About Your Project *
                </label>
                <textarea
                  required
                  rows={5}
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b-2 border-navy/50 py-3 text-navy focus:border-red outline-none transition-colors text-lg placeholder:text-navy/85 resize-none"
                  placeholder="What does your business do? What would you like us to create? Include your timeline and any useful links."
                />
              </div>

              <p className="text-navy/85 text-base leading-relaxed">
                We use these details to respond to your inquiry. Please do not
                include passwords, patient information, financial account
                details, or other sensitive information. Read our{" "}
                <Link href="/legal/privacy" className="underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/legal/terms" className="underline">
                  Website Terms
                </Link>
                . Sending an inquiry does not create a service agreement or
                subscribe you to marketing.
              </p>
              {/* Submit */}
              <div className="pt-4" aria-live="polite">
                {status === "sent" ? (
                  <p className="text-navy font-semibold text-lg">
                    ✓ Inquiry received. We will follow up by email to discuss
                    your project.
                  </p>
                ) : status === "error" ? (
                  <div>
                    <p className="text-red font-semibold mb-3">
                      Your inquiry could not be sent. Your details are still
                      here. Please try again.
                    </p>
                    <button
                      type="submit"
                      className="btn-primary !bg-navy hover:!bg-navy-dark w-full md:w-auto"
                    >
                      Try Again
                    </button>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary !bg-navy hover:!bg-navy-dark w-full md:w-auto disabled:opacity-50"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : "Send Project Inquiry"}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
