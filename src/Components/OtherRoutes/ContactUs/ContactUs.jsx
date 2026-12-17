import React, { useState } from "react";
import CommonHeader from "../CommonHeader/CommonHeader";
import ScrollReveal from "../../Common/ScrollReveal/ScrollReveal";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaSpinner,
} from "react-icons/fa";
import { FiAlertCircle, FiExternalLink } from "react-icons/fi";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectInterest: "Signet (3 & 4 BHK)",
    visitDate: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [ticketRef, setTicketRef] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) next.email = "Please enter a valid email address.";
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) next.phone = "Please enter a valid 10-digit phone number.";
    if (!formData.message.trim() || formData.message.trim().length < 8) next.message = "Please enter at least 8 characters.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus("submitting");
    setTimeout(() => {
      setTicketRef(`SWAM-INQ-${Math.floor(10000 + Math.random() * 90000)}`);
      setStatus("success");
    }, 800);
  };

  const handleReset = () => {
    setStatus("idle");
    setErrors({});
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectInterest: "Signet (3 & 4 BHK)",
      visitDate: "",
      message: "",
    });
  };

  return (
    <div className="bg-white text-navy-950 min-h-screen">
      <CommonHeader
        title="Connect With SWAM Buildcon"
        backgroundImage="/Images/projectsImages/HomeCarousal2.jpeg"
        pageName="CONTACT US"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold-600 block mb-3">
                PRIVATE ADVISORY
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-navy-950 mb-4">
                Reach Out To Our Team
              </h2>
              <p className="text-slate-600 font-light text-sm sm:text-base leading-relaxed">
                Whether you’re inquiring about our ongoing residences or wish to schedule a private
                site visit, our dedicated advisors are ready to assist.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="w-11 h-11 rounded-md bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 mb-1">
                    Corporate Office
                  </h3>
                  <p className="text-slate-600 text-sm font-light leading-relaxed mb-2">
                    Survey No. 61, Signet, Opp. Khodiyar Temple, Kaligam Road, New Ranip,
                    Ahmedabad - 382470
                  </p>
                  <a
                    href="https://maps.google.com/?q=Signet+New+Ranip+Ahmedabad+382470"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="w-11 h-11 rounded-md bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 mb-1">
                    Phone Desk
                  </h3>
                  <div className="text-slate-600 text-sm font-light space-y-1">
                    <a href="tel:+917927592000" className="hover:text-gold-600 block">
                      +91 79 2759 2000
                    </a>
                    <a href="tel:+919825012345" className="hover:text-gold-600 block">
                      +91 98250 12345
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="w-11 h-11 rounded-md bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 mb-1">
                    Email Queries
                  </h3>
                  <div className="text-slate-600 text-sm font-light space-y-1">
                    <a href="mailto:info@swambuildcon.com" className="hover:text-gold-600 block">
                      info@swambuildcon.com
                    </a>
                    <a href="mailto:sales@swambuildcon.com" className="hover:text-gold-600 block">
                      sales@swambuildcon.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="w-11 h-11 rounded-md bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                  <FaClock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950 mb-1">
                    Experience Lounge
                  </h3>
                  <p className="text-slate-600 text-sm font-light">
                    Monday – Saturday: 9:30 AM – 7:00 PM <br />
                    Sunday: Open for Scheduled Site Visits
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column Form */}
          <ScrollReveal variant="fade-left" className="lg:col-span-7">
            <div className="p-7 sm:p-11 rounded-lg bg-slate-50 border border-slate-200 shadow-sm">
              <div className="mb-8">
                <span className="text-xs uppercase tracking-[0.22em] font-semibold text-gold-600 block mb-2">
                  ONLINE ENQUIRY &amp; SITE VISIT
                </span>
                <h3 className="font-display text-3xl font-medium text-navy-950">
                  Send Us A Message
                </h3>
              </div>

              {status === "success" ? (
                <div className="p-8 rounded-lg bg-white border border-slate-200 text-center space-y-4">
                  <FaCheckCircle className="text-gold-600 text-4xl mx-auto" />
                  <div className="inline-block px-3 py-1 rounded-sm bg-slate-100 text-navy-950 font-mono text-xs font-semibold">
                    Enquiry ID: {ticketRef}
                  </div>
                  <h4 className="font-display text-2xl font-medium text-navy-950">
                    Message Dispatched Successfully
                  </h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-navy-950 font-semibold">{formData.name}</span>.
                    Our advisor for {formData.projectInterest} will reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.16em] bg-navy-950 text-white hover:bg-navy-850 transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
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
                      <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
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

                    <div>
                      <label htmlFor="contact-project" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                        Project Interest
                      </label>
                      <select
                        id="contact-project"
                        name="projectInterest"
                        value={formData.projectInterest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-sm bg-white border border-slate-300 text-navy-950 focus:outline-none focus:border-navy-950 text-sm"
                      >
                        <option value="Signet (3 & 4 BHK)">Signet (3 &amp; 4 BHK)</option>
                        <option value="Swam Symphony">Swam Symphony</option>
                        <option value="Shypram Heights">Shypram Heights</option>
                        <option value="Channel Partnership">Channel Partnership</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-visit" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Preferred Site Visit Date (Optional)
                    </label>
                    <input
                      id="contact-visit"
                      type="date"
                      name="visitDate"
                      value={formData.visitDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-sm bg-white border border-slate-300 text-navy-950 focus:outline-none focus:border-navy-950 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs uppercase tracking-wider font-semibold text-navy-900 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share your preferred unit size or site visit timing..."
                      className={`w-full px-4 py-3 rounded-sm bg-white border text-navy-950 placeholder-slate-400 focus:outline-none text-sm ${
                        errors.message ? "border-red-500" : "border-slate-300 focus:border-navy-950"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 rounded-sm font-semibold uppercase text-xs tracking-[0.18em] bg-navy-950 hover:bg-navy-850 text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-75"
                  >
                    {status === "submitting" ? (
                      <>
                        <FaSpinner className="animate-spin text-gold-400" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="text-gold-400" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
