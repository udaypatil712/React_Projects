// Projects.jsx
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Voter Verification System",
    desc: "A full-stack secure voting platform with admin & voter panels, Spring Boot backend, real-time results, and OTP email verification.",
    tech: "HTML, CSS, JavaScript, Spring Boot, MySQL",
  },
  {
    title: "Farm Equipment Rental Website",
    desc: "A platform for farmers to rent equipment, integrated Razorpay payments, authentication with JSP + Servlets.",
    tech: "HTML, CSS, JS, Bootstrap, Java Servlets, JSP, MySQL",
  },
  {
    title: "Gemini Clone (React)",
    desc: "A modern AI-chat UI clone built using React, with prompt input, response display, and clean component design.",
    tech: "React.js, Tailwind CSS",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-10 py-20 bg-gray-50">
      <h2 className="text-4xl font-bold mb-6">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}
