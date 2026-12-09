import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../assets/theonepeacefinallogo.webp";
import {
  FiInstagram,
  FiTwitter,
  FiLinkedin,
  FiGithub
} from "react-icons/fi";

const MotionLink = motion(Link);

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"], layoutEffect: false });
  const bigY = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
  const bigO = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const serviceLinks = [
    { label: "Software development", to: "/software-development-pondicherry/" },
    { label: "Website development", to: "/website-development-pondicherry/" },
    { label: "Mobile app development", to: "/mobile-app-development-pondicherry/" },
    { label: "Desktop application development", to: "/desktop-application-development/" },
    { label: "Billing software", to: "/billing-software/" },
    { label: "CRM and WhatsApp solutions", to: "/crm-whatsapp-solutions/" },
  ];
  const companyLinks = [
    { label: "Software company in Pondicherry", to: "/software-company-pondicherry/" },
    { label: "Software services in Auroville", to: "/software-company-auroville/" },
    { label: "Portfolio and products", to: "/portfolio/" },
    { label: "Contact The One Peace Technology", to: "/contact/" },
  ];
  const sathish = "sathish@theonepeace.in";

  return (
    <footer className="footer" ref={ref}>
      <div className="container footer-main">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src={logo}
              alt="The One Peace Technology"
              loading="lazy"
              decoding="async"
              width="990"
              height="557"
            />
          </Link>

          <p>
            Thoughtful software, practical automation and well-made
            apps for ambitious businesses.
          </p>

          <address className="footer-address">
            The One Peace Technology<br />
            No:13, Bharathi Nagar, Auroville Main Road, Kottakuppam, Vanur, Villupuram - 605104<br />
            <a href="tel:+919940447308">+91 99404 47308</a> ·{" "}
            <a href={`mailto:${sathish}`}>{sathish}</a>
          </address>

          <div className="footer-socials">
            {[
              { icon: FiInstagram, href: "https://www.instagram.com/the_one_peace_tech", label: "Instagram" },
              { icon: FiTwitter, href: "https://twitter.com/the_one_peace_tech", label: "Twitter" },
              { icon: FiLinkedin, href: "https://www.linkedin.com/in/sathish-surya", label: "LinkedIn" },
              { icon: FiGithub, href: "https://github.com/sathishjarvis", label: "GitHub" }
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                title={social.label}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="footer-social-link"
              >
                <social.icon />
              </motion.a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-5">Services</h4>
          <ul className="space-y-3">
            {serviceLinks.map(({ label, to }) => (
              <li key={to}>
                <MotionLink
                  to={to}
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      left: 0,
                      behavior: "instant",
                    });
                  }}
                  whileHover={{ x: 4, color: "#ffffff" }}
                  className="text-sm inline-block transition-colors"
                >
                  {label}
                </MotionLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-5">Locations &amp; company</h4>
          <ul className="space-y-3">
            {companyLinks.map(({ label, to }) => (
              <li key={to}>
                <MotionLink
                  to={to}
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      left: 0,
                      behavior: "instant",
                    });
                  }}
                  whileHover={{ x: 4, color: "#ffffff" }}
                  className="text-sm inline-block transition-colors"
                >
                  {label}
                </MotionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.div className="footer-big" style={{ y: bigY, opacity: bigO }} aria-hidden="true">
        The One Peace <br /> Technology
      </motion.div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} The One Peace Technology. All rights reserved.</span>
        <span>Built with intention and expertise.</span>
      </div>
    </footer>
  );
}
