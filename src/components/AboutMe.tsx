import { Card } from "@/ui/card";
import ShinyText from "../../components/ShinyText";

const AboutMe = () => {
  return (
    <section id="about" className="py-20 px-4 bg-transparent text-white">
      <div className="container mx-auto max-w-6xl ">
        <h2 className="text-4xl md:text-6xl font-bold mb-12 font-playfair flex justify-center" data-aos="fade-up">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Column */}
          <div data-aos="fade-right">
            <p className="text-lg mb-6 leading-relaxed">
              <ShinyText
                text="I'm a passionate MERN Stack Developer with expertise in building modern, responsive web applications. My journey in web development combines technical skills with a keen eye for user experience."
                disabled={false}
                speed={10}
                className="text-lg"
              />
            </p>
            <p className="text-lg mb-6 leading-relaxed">
              <ShinyText
                text="With experience in both frontend and backend technologies, I specialize in creating seamless, scalable solutions that deliver exceptional user experiences. I'm constantly learning and adapting to new technologies to stay at the forefront of web development."
                disabled={false}
                speed={10}
                className="text-lg"
              />
            </p>
            <p className="text-lg leading-relaxed">
              <ShinyText
                text="When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or expanding my knowledge in cybersecurity."
                disabled={false}
                speed={10}
                className="text-lg"
              />
            </p>
          </div>

          {/* Card Column */}
    <Card className="p-8 bg-card" data-aos="fade-left">
  <h3 className="text-2xl font-bold mb-6 text-accent font-playfair">
    What I Do
  </h3>

  <ul className="space-y-4 text-[17px] leading-relaxed">
    <li className="flex gap-3">
      <span className="text-accent font-bold">→</span>
      <span>
        Build scalable, responsive web applications using React,
        Next.js, and TypeScript with clean, maintainable architecture.
      </span>
    </li>

    <li className="flex gap-3">
      <span className="text-accent font-bold">→</span>
      <span>
        Develop secure backend services and REST APIs using Node.js,
        Express, PostgreSQL/MongoDB, and efficient schema design.
      </span>
    </li>

    <li className="flex gap-3">
      <span className="text-accent font-bold">→</span>
      <span>
        Implement modern, accessible UI/UX experiences using Tailwind
        CSS and component libraries like ShadCN/UI.
      </span>
    </li>

    <li className="flex gap-3">
      <span className="text-accent font-bold">→</span>
      <span>
        Optimize performance and reliability through caching,
        database indexing, CI/CD, and best development practices.
      </span>
    </li>

    <li className="flex gap-3">
      <span className="text-accent font-bold">→</span>
      <span>
        Collaborate in Agile teams using Git, code reviews, version
        control, and documentation for streamlined delivery.
      </span>
    </li>
  </ul>
</Card>

        </div>
      </div>
    </section>
  );
};

export default AboutMe;
