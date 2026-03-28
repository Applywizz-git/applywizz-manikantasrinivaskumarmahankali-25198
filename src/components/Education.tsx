import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="section-padding bg-background">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-center mb-4" data-aos="fade-up">
          <span className="gold-text">Education</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-14 rounded-full" data-aos="fade-up" data-aos-delay="100" />

        <div className="glass rounded-xl p-8 md:p-10 gold-border border text-center" data-aos="zoom-in" data-aos-delay="200">
          <GraduationCap size={48} className="text-primary mx-auto mb-4" />
          <h3 className="text-xl md:text-2xl font-heading font-bold mb-2">
            Master of Science in Information Science
          </h3>
          <p className="text-primary font-semibold">University of North Texas | USA</p>
          <p className="text-sm text-muted-foreground mt-1">May 2024</p>

          <h3 className="text-xl md:text-2xl font-heading font-bold mb-2 mt-8 border-t border-border pt-6">
            Bachelor of Technology in Computer Science and Engineering
          </h3>
          <p className="text-primary font-semibold">Amrita Sai Institute of Science and Technology | India</p>
          <p className="text-sm text-muted-foreground mt-1">Nov 2019</p>
        </div>
      </div>
    </section>
  );
};

export default Education;
