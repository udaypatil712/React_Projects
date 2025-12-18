// Navbar.jsx
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white fixed w-full top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">Uday.dev</h1>

      <div className="flex gap-6 text-lg font-medium">
        <a href="#home">Home</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
