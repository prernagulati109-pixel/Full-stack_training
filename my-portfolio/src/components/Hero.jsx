import React, { useEffect, useState } from "react";

function Hero() {
  const [text, setText] = useState("");
  const [scroll, setScroll] = useState(0);
  const [active, setActive] = useState("home");

  const fullText = "Full Stack Developer";

  // ✅ Typewriter Effect
  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;

      if (i === fullText.length) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // ✅ Scroll + Active Section
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = (window.scrollY / totalHeight) * 100;
      setScroll(progress);

      const sections = document.querySelectorAll("section");

      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
          current = section.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Navbar Item
  const navItem = (id, label) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={() => setActive(id)}
        className={`px-4 py-2 rounded-full transition-all duration-300
        ${
          active === id
            ? "bg-purple-600 text-white scale-105"
            : "text-gray-300 hover:bg-purple-600/30 hover:text-white"
        }`}
      >
        {label}
      </a>
    </li>
  );

  return (
    <div className="bg-[#0d0d0d] text-white">

      {/* Scroll Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 z-50"
        style={{ width: `${scroll}%` }}
      />

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 bg-black/80 fixed w-full z-40">
        <h1 className="text-2xl font-bold">
          Prerna<span className="text-purple-500">Dev</span>
        </h1>

        <ul className="hidden md:flex gap-4">
          {navItem("home", "Home")}
          {navItem("about", "About")}
          {navItem("skills", "Skills")}
          {navItem("projects", "Projects")}
          {navItem("contact", "Contact")}
        </ul>
      </nav>

      {/* HOME */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-32">
        <div>
          <h1 className="text-5xl font-bold">
            Hi, I'm <span className="text-purple-500">Prerna</span>
          </h1>

          <h2 className="text-3xl text-gray-300">
            {text} |
          </h2>
        </div>
      </section>

    </div>
  );
}

export default Hero;