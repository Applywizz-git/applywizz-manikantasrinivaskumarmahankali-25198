import { Award } from "lucide-react";
import { motion } from "framer-motion";

const certs = [
  "Google Cybersecurity Professional Certificate - Coursera",
  "IBM Cybersecurity Analyst Professional Certificate - Coursera",
  "Microsoft Cybersecurity Analyst Professional Certificate - Coursera",
  "Cybersecurity Foundations - LinkedIn Learning",
  "Learning Cybersecurity Risk Management - LinkedIn Learning",
  "Become a Cybersecurity Professional Learning Path - LinkedIn Learning",
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4" data-aos="fade-up">
          <span className="gold-text">Certifications</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-14 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div className="grid gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              className="glass rounded-xl p-5 flex items-center gap-4 gold-border border"
              data-aos="fade-up"
              data-aos-delay={i * 80}
              whileHover={{ x: 8 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Award size={22} className="text-primary shrink-0" />
              <p className="text-sm md:text-base font-medium">{cert}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
