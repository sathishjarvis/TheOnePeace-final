
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send, XCircle } from "lucide-react";
import { EMAIL, WHATSAPP } from "../lib/content";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  message: "",
};

const projectTypes = [
  "Learning management system",
  "CRM",
  "HRMS",
  "Marketing or campaign tool",
  "n8n automation",
  "Web application",
  "Mobile app",
  "Desktop app",
  "E-commerce",
  "Other",
];

const budgets = [
  "Under $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000+",
];

export default function ContactModal({ onClose }) {
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setStatus(null);
    setWhatsappUrl("");

    // Open a blank tab during the submit click.
    // This gives the browser a better chance of allowing the WhatsApp tab.
    const whatsappWindow = window.open("about:blank", "_blank");

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS;

      if (!accessKey) {
        throw new Error("Web3Forms access key is missing.");
      }

      const {
        name,
        email,
        phone,
        projectType,
        budget,
        message,
      } = formData;

      // STEP 1: Send email first
      const body = new FormData();

      body.append("access_key", accessKey);
      body.append("name", name);
      body.append("email", email);
      body.append("phone", phone);
      body.append("projectType", projectType);
      body.append("budget", budget || "Not specified");
      body.append("message", message);
      body.append("subject", `New project inquiry from ${name}`);
      body.append("from_name", "The One Peace Website");
      body.append("replyto", email);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Email submission failed."
        );
      }

      // STEP 2: Prepare WhatsApp message only after email success
      const whatsappNumber = String(WHATSAPP).replace(/\D/g, "");

      if (!whatsappNumber) {
        throw new Error("WhatsApp number is missing.");
      }

      const whatsappMessage = `
*NEW PROJECT INQUIRY*
----------------------------

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}

*Project Type:* ${projectType}
*Budget:* ${budget || "Not specified"}

*Project Details:*
${message}

----------------------------
Sent from The One Peace website.
      `.trim();

      const url =
        `https://wa.me/${whatsappNumber}?text=` +
        encodeURIComponent(whatsappMessage);

      setWhatsappUrl(url);

      // Try opening WhatsApp in the previously opened tab.
      // If the browser blocked the popup, the success screen
      // will provide a manual WhatsApp link.
      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.location.replace(url);
      }

      // Email successfully submitted
      setFormData(emptyForm);
      setStatus("success");

    } catch (error) {
      console.error("Contact form submission error:", error);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }

      setStatus("error");

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 40 }}
        transition={{
          type: "spring",
          damping: 26,
          stiffness: 300,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close form"
        >
          <XCircle size={24} />
        </button>

        <div className="modal-header">
          <h2 id="modal-title">Start your project</h2>
          <p>Tell us what you need and we will reply within 8 hours.</p>
        </div>

        {status === "success" ? (
          <motion.div
            className="state-box"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="success-icon">
              <CheckCircle2 size={64} />
            </div>

            <h3>Thank you!</h3>

            <p>
              Your project inquiry has been successfully submitted
              to our email. We will get back to you within 8 hours.
            </p>

            {whatsappUrl && (
              <p>
                Your WhatsApp message is ready. If WhatsApp did not
                open automatically,{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  click here to open WhatsApp
                </a>
                . Please press Send in WhatsApp to share your inquiry.
              </p>
            )}
          </motion.div>
        ) : status === "error" ? (
          <motion.div
            className="state-box"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="error-icon">!</div>

            <h3>Your email was not sent</h3>

            <p>
              Please try again, or email us at{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>

            <button
              className="retry-btn"
              onClick={() => setStatus(null)}
            >
              Try again
            </button>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="modal-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={onChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={onChange}
                  required
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={onChange}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="projectType">Project type *</label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={onChange}
                  required
                >
                  <option value="">Select project type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="budget">Budget range</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={onChange}
                >
                  <option value="">Select budget range</option>
                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Project details *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={onChange}
                required
                rows="4"
                placeholder="Tell us about your project, goals and any specific requirements..."
              />
            </div>

            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send project details
                </>
              )}
            </motion.button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
