import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";
import { useInquiry } from "../../context/InquiryContext";
import projects from "../../data/projects";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  project: "",
  propertyType: "",
  plotSize: "",
  message: "",
};

export default function InquiryModal() {
  const inquiry = useInquiry();
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (inquiry?.isOpen) {
      setForm({ ...EMPTY, ...inquiry.prefill });
      setSubmitted(false);
    }
  }, [inquiry?.isOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && inquiry?.closeInquiry();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inquiry]);

  if (!inquiry) return null;
  const { isOpen, closeInquiry, submitInquiry } = inquiry;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    submitInquiry(form);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end md:items-center justify-center bg-ink-950/60 backdrop-blur-sm px-0 md:px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeInquiry}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25 }}
            className="bg-cream-50 w-full md:max-w-lg rounded-t-2xl md:rounded-2xl shadow-card max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-ink-900/10 sticky top-0 bg-cream-50">
              <h3 id="inquiry-title" className="font-display text-xl text-ink-900">
                {submitted ? "Thank You" : "Request Details"}
              </h3>
              <button onClick={closeInquiry} aria-label="Close" className="text-ink-700 hover:text-ink-950">
                <X size={22} />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-10 flex flex-col items-center text-center gap-3">
                <CheckCircle2 size={48} className="text-moss-700" />
                <p className="text-ink-800">
                  Your enquiry has been received. Our sales team will contact you shortly.
                </p>
                <button
                  onClick={closeInquiry}
                  className="mt-2 rounded-full px-6 py-2.5 bg-ink-900 text-cream-50 text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-6 py-6 flex flex-col gap-4">
                <Field label="Full Name" name="name" value={form.name} onChange={handleChange} required />
                <Field label="Phone Number" name="phone" value={form.phone} onChange={handleChange} required type="tel" />
                <Field label="Email" name="email" value={form.email} onChange={handleChange} type="email" />

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-ink-800">Interested Project</span>
                  <select
                    name="project"
                    value={form.project}
                    onChange={handleChange}
                    className="rounded-lg border border-ink-900/15 px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                  >
                    <option value="">Select a project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </label>

                <Field label="Property Type" name="propertyType" value={form.propertyType} onChange={handleChange} placeholder="Residential / Commercial" />
                <Field label="Plot Size" name="plotSize" value={form.plotSize} onChange={handleChange} placeholder="e.g. 5 Marla" />

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-ink-800">Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    className="rounded-lg border border-ink-900/15 px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 rounded-full px-6 py-3 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors"
                >
                  Request Details
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, name, value, onChange, type = "text", required, placeholder }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-ink-800">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="rounded-lg border border-ink-900/15 px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
      />
    </label>
  );
}
