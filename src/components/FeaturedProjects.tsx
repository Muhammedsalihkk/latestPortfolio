"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { Badge } from "@/ui/badge";

const FeaturedProjects = () => {
  const projects = [
    {
      name: "WorkEasy",
      subtitle: "SaaS-Based Company and Employee Management Platform",
      link: "https://github.com/Muhammedsalihkk/Workeasy",
      image: "https://sutracms-production.s3.ap-south-1.amazonaws.com/6818a3384c718978a2f4109f/media/sutracms-17540240835919978/large",
      tech: ["React.js", "TypeScript", "Microservice", "Express.js" , "Docker"],
      desc: "",
    },
    {
      name: "Kodlar CRM",
      subtitle: "SaaS-Based Customer Relationship Management Platform",
      link: "https://crm.kodlar.in",
      image: "https://d3a7ykdi65m4cy.cloudfront.net/en/s3fs-public/inline-images/MS-Dynamics-365-Interface-01.png",
      tech: ["React.js", "TypeScript", "Tailwind CSS", "Redux Toolkit (RTK)", "Node.js", "Express.js", "MongoDB"],
      desc: ""
    }



  ];

  return (
    <section id="projects" className="py-20 px-4 bg-transparent text-white">
      <div className="container mx-auto max-w-7xl">
        <h2
          className="text-4xl md:text-6xl font-bold mb-12 text-center font-playfair"
          data-aos="fade-up"
        >
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 ">
          {projects.map((project, i) => (
            <CardContainer key={i} className="inter-var">
              <CardBody className="bg-gray-50 dark:bg-zinc-900 h-50 relative group/card border dark:border-white/[0.1] border-black/[0.1] w-[20rem] sm:w-[22rem] rounded-2xl p-5 hover:shadow-2xl transition-all duration-300">
                <CardItem translateZ="50" className="text-2xl font-bold text-neutral-800 dark:text-white">
                  {project.name}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-sm text-neutral-500 dark:text-neutral-300 mt-1"
                >
                  {project.subtitle}
                </CardItem>

                <CardItem translateZ="80" className="w-full h-50 mt-4">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    className="h-52 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  />
                </CardItem>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.slice(0, 5).map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="border-primary text-primary text-[10px] px-2 py-1">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <CardItem
                  as="p"
                  translateZ="40"
                  className="text-xs text-neutral-500 dark:text-neutral-300 mt-3"
                >
                  {project.desc}
                </CardItem>

                <div className="flex justify-between items-center mt-6">
                  <CardItem
                    translateZ={20}
                    as="a"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium px-3 py-1.5 rounded-md bg-red-300 text-black dark:bg-white hover:opacity-80 transition"
                  >
                    Visit →
                  </CardItem>
                  <CardItem
                    translateZ={20}
                    as="button"
                    className="text-xs px-3 py-1.5 rounded-md border border-white/30 text-white hover:bg-white/10 transition"
                  >
                    Details
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
