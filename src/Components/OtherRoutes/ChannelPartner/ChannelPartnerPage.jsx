import { useState } from "react";
import CommonHeader from "../CommonHeader/CommonHeader";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import {
  FiDollarSign,
  FiHeadphones,
  FiFileText,
  FiGrid,
  FiClock,
  FiBook,
  FiCheck,
  FiSend,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";

const benefits = [
  { id: 1, icon: FiDollarSign, title: "Attractive Commission", description: "Earn industry-leading brokerage on every successful booking, paid out on time." },
  { id: 2, icon: FiHeadphones, title: "Dedicated Support Team", description: "A single point of contact for site visits, documentation, and client queries." },
  { id: 3, icon: FiFileText, title: "Marketing Collateral", description: "Direct access to digital brochures, walkthrough videos, floor plans, and pricing sheets." },
  { id: 4, icon: FiGrid, title: "Real-Time Inventory", description: "Track unit availability, pricing tiers, and offers as they update." },
  { id: 5, icon: FiClock, title: "Timely Disbursals", description: "Transparent brokerage tracking with scheduled disbursals after registration milestones." },
  { id: 6, icon: FiBook, title: "Training & Onboarding", description: "Project walkthroughs and briefing sessions so your team pitches with authority." },
];

const steps = [
  { id: 1, label: "01", title: "Register", desc: "Submit the partner application form with your agency and RERA credentials." },
  { id: 2, label: "02", title: "Verification", desc: "Our partner relations desk verifies your details and activates your account." },
  { id: 3, label: "03", title: "Access Kit", desc: "Receive brochures, master plans, pricing slabs, and marketing collaterals." },
  { id: 4, label: "04", title: "Grow & Earn", desc: "Introduce qualified homebuyers and enjoy prompt payouts on every closure." },
];

const ChannelPartnerPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    firmName: "",
    email: "",
    phone: "",
    reraNumber: "",
    city: "Ahmedabad",
    experience: "1-3 years",
    message: "",
    consent: true,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (!formData.firmName.trim() || formData.firmName.trim().length < 2) nextErrors.firmName = "Please enter your firm name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) nextErrors.email = "Please enter a valid email address.";
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) nextErrors.phone = "Please enter a valid 10-digit phone number.";
    if (!formData.city.trim()) nextErrors.city = "Please enter your operating city.";
    if (!formData.consent) nextErrors.consent = "Please accept communication consent.";
    return nextErrors;
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef({
        refCode: `SWAM-CP-${Math.floor(100000 + Math.random() * 900000)}`,
        name: formData.name.trim(),
        firmName: formData.firmName.trim(),
        email: formData.email.trim(),
      });
    }, 800);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setFormData({
      name: "",
      firmName: "",
      email: "",
      phone: "",
      reraNumber: "",
      city: "Ahmedabad",
      experience: "1-3 years",
      message: "",
      consent: true,
    });
  };

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Grow Your Business With SWAM"
        backgroundImage="/Images/AboutHomeImage.jpeg"
        pageName="CHANNEL PARTNER"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Channel Partner", path: "/partner" },
        ]}
      />

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal variant="fade-up" className="max-w-2xl mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600 block mb-3">
            PARTNER ADVANTAGES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950">
            Why Top Agencies <span className="italic text-gold-600">Choose SWAM</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <ScrollReveal key={b.id} variant="fade-up" delay={(i % 3) * 70}>
                <div className="h-full p-7 rounded-lg bg-slate-50 border border-slate-200 hover:border-gold-500 transition-colors">
                  <div className="w-11 h-11 rounded-md bg-navy-950 text-gold-400 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-navy-950 mb-2">{b.title}</h3>
                  <p className="text-slate-600 font-light text-sm leading-relaxed">{b.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 4-Step Pathway in Deep Navy */}
      <section className="py-20 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up" className="max-w-2xl mb-14">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-400 block mb-3">
              ONBOARDING PATHWAY
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-white">
              How The Partnership Works
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <ScrollReveal key={s.id} variant="fade-up" delay={i * 80}>
                <div className="border-t border-white/20 pt-6">
                  <span className="font-display text-4xl font-medium text-gold-400 block mb-3">
                    {s.label}
                  </span>
                  <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-300 text-sm font-light leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form on Crisp White */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="register-form">
        <ScrollReveal variant="fade-up">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-7 sm:p-12 shadow-sm">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-gold-600 font-semibold uppercase tracking-[0.22em] text-xs">
                PARTNER REGISTRATION
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-navy-950 mt-2">
                Apply As An Official Channel Partner
              </h2>
            </div>

            {submittedRef ? (
              <div className="p-8 rounded-lg bg-white border border-slate-200 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center mx-auto text-2xl">
                  <FiCheck />
                </div>
                <div className="inline-block px-3 py-1 rounded-sm bg-slate-100 text-navy-950 font-mono text-xs font-semibold">
                  Reference ID: {submittedRef.refCode}
                </div>
                <h3 className="font-display text-3xl font-medium text-navy-950">Application Received</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-navy-950 font-semibold">{submittedRef.name}</span> ({submittedRef.firmName}). Our partner desk will reach out via {submittedRef.email} within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] bg-navy-950 text-white hover:bg-navy-850 transition-colors"
                >
                  Register Another Firm
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="cp-name" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="cp-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="Enter your full name"
                      className={`w-full px-4 py-3 rounded-sm bg-white border text-navy-950 placeholder-slate-400 focus:outline-none text-sm ${
                        errors.name ? "border-red-500" : "border-slate-300 focus:border-navy-950"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cp-firm" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Firm / Agency Name *
                    </label>
                    <input
                      id="cp-firm"
                      type="text"
                      value={formData.firmName}
                      onChange={(e) => handleFieldChange("firmName", e.target.value)}
                      placeholder="e.g. Apex Realty"
                      className={`w-full px-4 py-3 rounded-sm bg-white border text-navy-950 placeholder-slate-400 focus:outline-none text-sm ${
                        errors.firmName ? "border-red-500" : "border-slate-300 focus:border-navy-950"
                      }`}
                    />
                    {errors.firmName && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.firmName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="cp-email" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="cp-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder="name@agency.com"
                      className={`w-full px-4 py-3 rounded-sm bg-white border text-navy-950 placeholder-slate-400 focus:outline-none text-sm ${
                        errors.email ? "border-red-500" : "border-slate-300 focus:border-navy-950"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cp-phone" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="cp-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 rounded-sm bg-white border text-navy-950 placeholder-slate-400 focus:outline-none text-sm ${
                        errors.phone ? "border-red-500" : "border-slate-300 focus:border-navy-950"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="cp-rera" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      RERA Number (Optional)
                    </label>
                    <input
                      id="cp-rera"
                      type="text"
                      value={formData.reraNumber}
                      onChange={(e) => handleFieldChange("reraNumber", e.target.value)}
                      placeholder="PR/GJ/..."
                      className="w-full px-4 py-3 rounded-sm bg-white border border-slate-300 text-navy-950 placeholder-slate-400 focus:outline-none focus:border-navy-950 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="cp-city" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Operating City *
                    </label>
                    <input
                      id="cp-city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleFieldChange("city", e.target.value)}
                      className={`w-full px-4 py-3 rounded-sm bg-white border text-navy-950 text-sm focus:outline-none ${
                        errors.city ? "border-red-500" : "border-slate-300 focus:border-navy-950"
                      }`}
                    />
                    {errors.city && <p className="mt-1.5 text-xs text-red-600">{errors.city}</p>}
                  </div>

                  <div>
                    <label htmlFor="cp-exp" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Experience
                    </label>
                    <select
                      id="cp-exp"
                      value={formData.experience}
                      onChange={(e) => handleFieldChange("experience", e.target.value)}
                      className="w-full px-4 py-3 rounded-sm bg-white border border-slate-300 text-navy-950 text-sm focus:outline-none focus:border-navy-950"
                    >
                      <option value="Under 1 year">Under 1 year</option>
                      <option value="1-3 years">1–3 years</option>
                      <option value="3-5 years">3–5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cp-notes" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    id="cp-notes"
                    rows="3"
                    value={formData.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    placeholder="Share details about your primary buyer network..."
                    className="w-full px-4 py-3 rounded-sm bg-white border border-slate-300 text-navy-950 placeholder-slate-400 focus:outline-none focus:border-navy-950 text-sm"
                  />
                </div>

                <div>
                  <label className="inline-flex items-start gap-3 cursor-pointer text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => handleFieldChange("consent", e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-navy-950"
                    />
                    <span>
                      I authorize SWAM Buildcon representatives to contact me regarding channel partner onboarding and inventory.
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1.5 text-xs text-red-600">{errors.consent}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-sm font-semibold uppercase text-xs tracking-[0.18em] bg-navy-950 hover:bg-navy-850 text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {submitting ? (
                    <>
                      <FiLoader className="w-4 h-4 animate-spin text-gold-400" />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <FiSend className="w-4 h-4 text-gold-400" />
                      <span>Submit Partner Application</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default ChannelPartnerPage;
