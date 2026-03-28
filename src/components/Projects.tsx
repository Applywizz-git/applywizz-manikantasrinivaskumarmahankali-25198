import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Database, Activity, Cloud } from "lucide-react";

const projects = [
  {
    title: "Real-Time SOC Threat Detection & SIEM Dashboard",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    icon: <Activity size={32} className="text-primary" />,
    bullets: [
      "Engineered a Splunk-based SIEM environment to onboard and normalize logs from Linux servers, web applications, and network devices, improving centralized visibility for security monitoring.",
      "Implemented use cases and detection logic for brute-force attempts and suspicious login behavior, which helped prioritize high-risk alerts and improve analyst investigation workflows.",
      "Developed custom dashboards and alert workflows to track incident trends and response metrics, enabling quicker decision-making during active security events.",
    ],
  },
  {
    title: "Cloud Security Monitoring & IAM Risk Analysis",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    icon: <Cloud size={32} className="text-primary" />,
    bullets: [
      "Configured AWS CloudTrail and IAM logging to capture user activity and API usage, enabling continuous monitoring of access patterns across cloud resources.",
      "Reviewed and adjusted IAM policies and roles to remove excessive permissions, improving access control and reducing exposure of sensitive cloud assets.",
      "Built Python scripts using Boto3 to scan S3 buckets for public access and insecure configurations, helping enforce security baselines across cloud storage.",
    ],
  },
  {
    title: "Vulnerability Assessment & Risk Scoring System",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    icon: <Database size={32} className="text-primary" />,
    bullets: [
      "Executed vulnerability scans on application and system components, organizing findings based on CVSS scores to support structured remediation planning.",
      "Mapped identified vulnerabilities to risk levels and compliance requirements, improving tracking of security gaps across environments.",
      "Created risk reports and remediation summaries for stakeholders, supporting informed decision-making and improving overall security posture.",
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding hero-bg relative overflow-hidden">
      {/* Parallax stripe */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "repeating-linear-gradient(45deg, hsl(42 85% 50%), hsl(42 85% 50%) 1px, transparent 1px, transparent 40px)",
      }} />

      <div className="container mx-auto max-w-6xl relative z-10">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4" style={{ color: "hsl(40 15% 92%)" }} data-aos="fade-up">
          Featured <span className="gold-text">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-14 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div data-aos="fade-up" data-aos-delay="200">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {projects.map((project, i) => (
              <SwiperSlide key={i} className="h-auto">
                <div className="glass rounded-xl overflow-hidden h-full gold-border border flex flex-col group">
                  <div className="w-full h-48 overflow-hidden relative border-b border-border/50">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 p-2 bg-black/40 backdrop-blur-md rounded-lg border border-white/10">
                      {project.icon}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-heading font-bold mb-4" style={{ color: "hsl(40 15% 92%)" }}>
                      {project.title}
                    </h3>
                    <ul className="space-y-2 flex-1">
                      {project.bullets.map((b, j) => (
                        <li key={j} className="text-sm leading-relaxed flex gap-2" style={{ color: "hsl(35 10% 60%)" }}>
                          <span className="text-primary mt-1 shrink-0">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Projects;
