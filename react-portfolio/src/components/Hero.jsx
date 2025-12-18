// Hero.jsx
export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-start px-10 bg-gray-50">
      <h1 className="text-5xl font-bold">Hi, I'm <span className="text-blue-600">Uday Patil</span></h1>

      <p className="mt-4 text-xl text-gray-700 max-w-xl">
        Full Stack Developer (Java + React) with experience in 
        building scalable web applications using Spring Boot, 
        React.js, MySQL, and REST APIs. Passionate about clean UI and 
        modern frontend development.
      </p>

      <a
        href="#projects"
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg"
      >
        View My Work
      </a>
    </section>
  );
}
