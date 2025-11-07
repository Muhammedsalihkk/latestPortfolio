import { Card } from "@/ui/card";
import { Badge } from "@/ui/badge";
import { ExternalLink } from "lucide-react";

const EducationAndCertification = () => {
  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "University of Calicut",
      period: "2021 – 2024",
      details: [
        "Focused on software development, web technologies, and database management systems"
      ]
    },

  ];

  const certifications = [
    "EC-Council Certified Ethical Hacker (CEH)",
    "Skill India NSQF — Junior Software Developer",
    "Advanced Diploma in Cyber Defense (RedTeam Hacker Academy)",
    "On-Job Training — Keltron"
  ];

  return (
    <section id="education" className="py-20 px-4 bg-transparent text-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-12 text-white font-playfair flex justify-center" data-aos="fade-up">Education </h2>
        <div className="flex justify-center">
          {education.map((edu, index) => (
            <Card key={index} className="p-6 bg-card hover:shadow-lg transition-shadow" data-aos="fade-up" data-aos-delay={index * 100}>
              <h3 className="text-xl font-bold text-accent mb-2 font-playfair">{edu.degree}</h3>
              <p className="text-lg text-primary mb-1 font-light">{edu.institution}</p>
              <Badge className="bg-primary text-primary-foreground mb-4">{edu.period}</Badge>
              <ul className="space-y-2 mt-4">
                {edu.details.map((detail, idx) => (
                  <li key={idx} className="flex gap-2 text-sm">
                    <span className="text-accent mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default EducationAndCertification;