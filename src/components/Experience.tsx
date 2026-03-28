import { Briefcase } from "lucide-react";

const jobs = [
  {
    title: "Cybersecurity Analyst",
    company: "Rapid7",
    period: "Sep 2024 - Present",
    location: "TX, USA",
    bullets: [
      "Analyzed SIEM alerts in Splunk and IBM QRadar across Windows, Linux, and network logs to detect unauthorized access and anomalous behavior, improving threat detection accuracy by 35%.",
      "Performed real-time alert triage and incident management by correlating logs and mapping attack patterns using the MITRE ATT&CK framework, reducing mean time to detect by 30%.",
      "Investigated security incidents across endpoint, Active Directory, and network environments including phishing, brute-force attempts, and privilege escalation using log analysis and threat intelligence, reducing response time by 28%.",
      "Developed Python automation scripts to process and analyze large log datasets for anomaly detection, significantly reducing manual effort and improving SOC efficiency by 40%.",
      "Conducted vulnerability assessments on enterprise systems and cloud workloads, identifying critical risks and collaborating with engineering teams to achieve a 25% reduction in high-severity vulnerabilities.",
      "Monitored AWS CloudTrail and IAM logs to detect unauthorized API activity and privilege misuse, collaborating with cloud teams to enforce least privilege and reduce access risks by 30%.",
      "Tuned SIEM detection rules and performed threat hunting using Splunk queries to improve alert quality, reducing false positives by 25% and enhancing detection coverage.",
      "Executed SOC-based incident response activities across detection, containment, and recovery phases using ServiceNow SecOps, ensuring SLA compliance and maintaining audit-ready records.",
    ],
  },
  {
    title: "Information Security Analyst",
    company: "Tech Mahindra",
    period: "Jul 2019 - Aug 2022",
    location: "Hyderabad, India",
    bullets: [
      "Reviewed system and database access logs using SQL to validate adherence to access control policies, strengthening audit traceability and improving data security compliance by 20%.",
      "Performed access reviews by evaluating user roles and permissions against IAM and least privilege standards, reducing unauthorized exposure across critical systems.",
      "Partnered with QA and development teams to incorporate security validation checks into test cycles, ensuring vulnerabilities were identified early and reducing production defects by 25%.",
      "Supported incident management and investigations by analyzing application behavior and system logs, improving root cause clarity and reducing resolution timelines by 22%.",
      "Performed structured risk assessments on business processes to identify control gaps, enabling implementation of mitigation strategies that reduced operational risk exposure.",
      "Developed and maintained security policies, procedures, and audit documentation aligned with ISO 27001 and NIST frameworks, improving audit readiness and reducing compliance gaps by 20%.",
      "Enforced change management governance by reviewing system changes against security standards, minimizing unauthorized modifications and improving overall system stability.",
      "Contributed to secure SDLC practices by embedding security requirements during requirement analysis and development phases, resulting in an 18% reduction in application vulnerabilities.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4" data-aos="fade-up">
          Professional <span className="gold-text">Experience</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-14 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {jobs.map((job, i) => (
              <div
                key={i}
                className="relative pl-12 md:pl-20"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                {/* Dot */}
                <div className="absolute left-2 md:left-6 top-1 w-5 h-5 rounded-full bg-primary gold-glow border-4 border-background" />

                <div className="glass rounded-xl p-6 md:p-8 gold-border border">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Briefcase size={18} className="text-primary" />
                    <h3 className="text-lg md:text-xl font-heading font-bold">{job.title}</h3>
                  </div>
                  <p className="text-sm text-primary font-semibold">{job.company}</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    {job.period} · {job.location}
                  </p>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                        <span className="text-primary mt-1.5 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
