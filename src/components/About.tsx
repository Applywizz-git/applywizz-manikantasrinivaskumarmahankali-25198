import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AnimatedCounter } from "./AnimatedCounter";

const summaryParagraphs = [
  "Cybersecurity Analyst with 4+ years of experience in Security Operations, Incident Response, and GRC across enterprise and financial environments, supporting secure and compliant IT systems.",
  "Experienced in monitoring and analyzing security events using SIEM tools (Splunk, IBM QRadar), performing alert triage, and investigating threats using MITRE ATT&CK and threat intelligence.",
  "Hands-on expertise in AWS cloud security, IAM, and CloudTrail monitoring, identifying access risks and strengthening cloud security posture through effective controls.",
  "Strong background in vulnerability assessment, risk analysis, and compliance frameworks (NIST, ISO 27001), supporting audit readiness and reducing security risks.",
  "Proven ability to collaborate with cross-functional teams to improve incident response efficiency, security monitoring, and overall enterprise security posture.",
];

const stats = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 2, suffix: "+", label: "Companies" },
  { value: 6, suffix: "", label: "Certifications" },
  { value: 30, suffix: "%", label: "Faster Detection" },
];

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto max-w-5xl">
        <h2
          className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4"
          data-aos="fade-up"
        >
          About <span className="gold-text">Me</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-12 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div className="space-y-4 text-muted-foreground leading-relaxed" data-aos="fade-up" data-aos-delay="200">
          {summaryParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
          {stats.map((s, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 text-center gold-border border"
              data-aos="zoom-in"
              data-aos-delay={i * 100}
            >
              <AnimatedCounter value={s.value} suffix={s.suffix} />
              <p className="text-xs md:text-sm text-muted-foreground mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
