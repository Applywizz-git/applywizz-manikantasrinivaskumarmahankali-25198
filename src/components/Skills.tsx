import { motion } from "framer-motion";
import { Code, Cloud, Database, BarChart, GitBranch, Server, Layers, CheckCircle } from "lucide-react";

const skillCategories = [
  {
    title: "Security Operations & Threat Detection",
    icon: <Server size={22} />,
    skills: ["SIEM (Splunk, IBM QRadar)", "Security Monitoring", "Log Analysis", "Security Event Analysis", "Alert Triage", "Incident Response", "Incident Management", "Detection Engineering", "Threat Hunting", "MITRE ATT&CK Framework"],
  },
  {
    title: "Security Tools & Technologies",
    icon: <Database size={22} />,
    skills: ["SOAR", "EDR (CrowdStrike)", "IDS/IPS", "Endpoint Security", "Email Security (Phishing Analysis)", "Network Traffic Analysis", "Wireshark"],
  },
  {
    title: "Cloud Security",
    icon: <Cloud size={22} />,
    skills: ["AWS Security (IAM, CloudTrail, GuardDuty, S3 Security)", "Azure Security (Microsoft Defender for Cloud)", "Cloud Security Monitoring", "Identity & Access Management (IAM)", "Privileged Access Controls"],
  },
  {
    title: "Vulnerability & Risk Management",
    icon: <Layers size={22} />,
    skills: ["Vulnerability Assessment", "CVSS Scoring", "Risk Analysis", "Risk Assessment", "Security Control Validation", "Remediation Tracking"],
  },
  {
    title: "Governance, Risk & Compliance",
    icon: <CheckCircle size={22} />,
    skills: ["NIST Cybersecurity Framework", "ISO 27001", "SOC 2", "HIPAA", "Security Policies & Controls", "Audit Support", "Compliance Monitoring", "Risk Governance"],
  },
  {
    title: "Programming & Automation",
    icon: <Code size={22} />,
    skills: ["Python (Security Automation, Log Parsing, Scripting)", "SQL (Data Analysis, Anomaly Detection)", "Bash Scripting"],
  },
  {
    title: "Security Platforms & Enterprise Tools",
    icon: <GitBranch size={22} />,
    skills: ["ServiceNow (Incident & Security Operations)", "Jira", "Confluence", "Splunk Dashboards", "Microsoft Sentinel (SIEM - conceptual exposure)"],
  },
  {
    title: "Networking & Security Fundamentals",
    icon: <BarChart size={22} />,
    skills: ["TCP/IP", "DNS", "HTTP/HTTPS", "VPN", "Firewalls", "Network Security", "OSI Model", "Access Control Models", "Windows Event Logs", "Linux Logs", "Active Directory Logs"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-background">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4" data-aos="fade-up">
          Technical <span className="gold-text">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-14 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              className="glass rounded-xl p-6 gold-border border group"
              data-aos="fade-up"
              data-aos-delay={i * 60}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-primary">{cat.icon}</div>
                <h3 className="font-heading font-bold text-sm md:text-base">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <span
                    key={j}
                    className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
