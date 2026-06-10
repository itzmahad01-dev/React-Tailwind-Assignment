import { Menu } from "lucide-react";

function App() {
  return (
    <div className="bg-black text-white min-h-screen scroll-smooth">
      
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-black shadow-lg z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">
            Mahad <span className="text-amber-500">Codes</span>
          </h1>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#hero" className="hover:text-amber-500 transition">Home</a>
            <a href="#about" className="hover:text-amber-500 transition">About</a>
            <a href="#projects" className="hover:text-amber-500 transition">Projects</a>
            <a href="#contact" className="hover:text-amber-500 transition">Contact</a>

            <button className="bg-amber-500 px-4 py-2 rounded hover:bg-amber-600">
              Register
            </button>

            <button className="bg-zinc-800 px-4 py-2 rounded hover:bg-zinc-700">
              Login
            </button>
          </nav>

          <Menu className="md:hidden text-amber-500 cursor-pointer" size={30} />
        </div>
      </header>

      {/* Hero */}
      <section
        id="hero"
        className="pt-32 pb-20 px-6 flex flex-col items-center text-center"
      >
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-4">
            Hi, I'm <span className="text-amber-500">Mahad</span>
          </h1>

          <p className="text-gray-400 text-lg mb-6">
            I'm a passionate web developer dedicated to crafting clean,
            responsive, and user-friendly websites. My goal is to turn ideas
            into interactive digital experiences that inspire and engage people.
          </p>

          <button className="bg-amber-500 px-6 py-3 rounded-lg hover:bg-amber-600 transition">
            View My Work
          </button>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="bg-zinc-900 py-20 px-6 text-center"
      >
        <h2 className="text-4xl font-bold text-amber-500 mb-6">
          About Me
        </h2>

        <p className="max-w-3xl mx-auto text-gray-400">
          I'm a self-taught web developer with a strong interest in design and
          clean UI. I love learning new technologies and turning ideas into
          real projects using HTML, CSS, JavaScript and React.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <span className="bg-black px-4 py-2 rounded-full border border-zinc-700">
            HTML
          </span>
          <span className="bg-black px-4 py-2 rounded-full border border-zinc-700">
            CSS
          </span>
          <span className="bg-black px-4 py-2 rounded-full border border-zinc-700">
            JavaScript
          </span>
          <span className="bg-black px-4 py-2 rounded-full border border-zinc-700">
            React
          </span>
          <span className="bg-black px-4 py-2 rounded-full border border-zinc-700">
            Tailwind CSS
          </span>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="py-20 px-6"
      >
        <h2 className="text-4xl font-bold text-center text-amber-500 mb-10">
          My Projects
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-lg hover:shadow-amber-500/20 transition">
            <h3 className="text-xl font-semibold text-amber-500 mb-3">
              Result Checker App
            </h3>
            <p className="text-gray-400">
              A simple JavaScript app that calculates and displays student grades.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-lg hover:shadow-amber-500/20 transition">
            <h3 className="text-xl font-semibold text-amber-500 mb-3">
              Responsive Navbar
            </h3>
            <p className="text-gray-400">
              Modern responsive navigation bar with hamburger menu.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl hover:-translate-y-2 hover:shadow-lg hover:shadow-amber-500/20 transition">
            <h3 className="text-xl font-semibold text-amber-500 mb-3">
              Portfolio Website
            </h3>
            <p className="text-gray-400">
              Personal portfolio built using React and Tailwind CSS.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-zinc-900 py-20 px-6"
      >
        <h2 className="text-4xl font-bold text-center text-amber-500 mb-10">
          Contact Me
        </h2>

        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="bg-zinc-800 border border-zinc-700 p-3 rounded outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="bg-zinc-800 border border-zinc-700 p-3 rounded outline-none"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="bg-zinc-800 border border-zinc-700 p-3 rounded outline-none"
          ></textarea>

          <button className="bg-amber-500 py-3 rounded hover:bg-amber-600 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-500 py-10 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Mahad <span className="text-amber-500">Codes</span>
        </h2>

        <div className="flex justify-center gap-6 mb-6">
          <a href="#" className="text-amber-500 hover:text-white transition">
            Facebook
          </a>

          <a href="#" className="text-amber-500 hover:text-white transition">
            Instagram
          </a>

          <a href="#" className="text-amber-500 hover:text-white transition">
            GitHub
          </a>

          <a href="#" className="text-amber-500 hover:text-white transition">
            LinkedIn
          </a>
        </div>

        <p className="text-gray-500">
          © 2026 Mahad Codes. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;