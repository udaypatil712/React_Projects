// ProjectCard.jsx
export default function ProjectCard({ title, desc, tech }) {
  return (
    <div className="p-6 border rounded-xl shadow-md bg-white hover:scale-[1.02] transition">
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-700 mb-3">{desc}</p>
      <p className="text-sm text-blue-600 font-semibold">{tech}</p>
    </div>
  );
}
