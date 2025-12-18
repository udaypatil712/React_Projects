// Skills.jsx
const skills = [
  "Java", "JavaScript", "React.js", "Redux",
  "Node.js", "MongoDB", "MySQL",
  "Hibernate", "Spring Boot",
  "HTML", "CSS", "Bootstrap",
];

export default function Skills() {
  return (
    <section id="skills" className="px-10 py-20 bg-white">
      <h2 className="text-4xl font-bold mb-6">Skills</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="p-4 shadow-md border rounded-lg text-center font-medium bg-gray-50"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
