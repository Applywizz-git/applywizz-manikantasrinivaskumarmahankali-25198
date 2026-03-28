import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="section-padding hero-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl" />

      <div className="container mx-auto max-w-3xl relative z-10">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4" style={{ color: "hsl(40 15% 92%)" }} data-aos="fade-up">
          Get in <span className="gold-text">Touch</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-14 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div className="grid gap-6 sm:grid-cols-3" data-aos="fade-up" data-aos-delay="200">
          {[
            { icon: <Mail size={24} />, label: "Email", value: "srinim314@gmail.com", href: "mailto:srinim314@gmail.com" },
            { icon: <Phone size={24} />, label: "Phone", value: "+1 (469) 414-7327", href: "tel:+14694147327" },
            { icon: <MapPin size={24} />, label: "Location", value: "Dallas, TX", href: undefined },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="glass rounded-xl p-6 text-center gold-border border"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-primary mx-auto mb-3 flex justify-center">{item.icon}</div>
              <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="text-sm font-medium hover:text-primary transition-colors" style={{ color: "hsl(40 15% 92%)" }}>
                  {item.value}
                </a>
              ) : (
                <p className="text-sm font-medium" style={{ color: "hsl(40 15% 92%)" }}>{item.value}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
