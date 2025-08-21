// src/components/About.jsx
import { useEffect, useRef, useState } from "react";

// tiny hook for on-scroll reveal (no extra deps)
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.unobserve(el);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, show };
}

export default function About() {
  const intro = useReveal(0.2);

  const edu = [
    {
      degree: "B.Tech — Electronics and Communication Engineering",
      school: "IGDTUW, Delhi",
      time: "2023 – 2027",
      extra: "CGPA: 8.06",
      badges: ["Core ECE", "AI/ML", "Blockchain–IoT Research"],
    },
    {
      degree: "Senior Secondary (XII)",
      school: "Sant Gyaneshwar Model School",
      time: "2022",
      extra: "87.8%",
      badges: ["PCM", "CBSE", "Delhi"],
    },
  ];

  const languages = ["Python", "C++", "C", "JavaScript", "HTML", "CSS"];
  const tech = ["React.js", "Node.js", "Express", "Tailwind CSS"];
  const tools = ["MongoDB", "MySQL", "VS Code", "GitHub"];

  return (
    <div
      name="About"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
    >
      {/* Stylish heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">About</h1>
        <div className="h-[3px] w-24 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 mt-2" />
      </div>

      {/* Glass intro card */}
      <div
        ref={intro.ref}
        className={`rounded-2xl border border-black/5 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-5 md:p-6 transition-all duration-700 ${
          intro.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* accent strip */}
        <div className="flex gap-4">
          <span className="hidden sm:block w-1.5 rounded-full bg-gradient-to-b from-emerald-400 via-teal-500 to-sky-500" />
          <div className="flex-1">
            <p className="text-base md:text-lg font-medium">
              B.Tech ECE student at <span className="font-semibold">IGDTUW, Delhi</span>, with
              hands-on experience across <span className="font-semibold">AI/ML</span>,{" "}
              <span className="font-semibold">Blockchain</span>, <span className="font-semibold">IoT</span>,
              and full-stack projects.
            </p>
            <p className="mt-4 text-sm md:text-base text-gray-700">
              I enjoy solving real-world problems with data-driven solutions such as precision
              agriculture, healthcare AI, and end-to-end web applications. Member of{" "}
              <span className="font-semibold">GFG</span> & <span className="font-semibold">Robolution</span>{" "}
              clubs at IGDTUW.
            </p>

            {/* quick tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {["ECE @ IGDTUW", "AI/ML", "Blockchain", "IoT", "Full-stack"].map((t) => (
                <span
                  key={t}
                  className="text-xs md:text-[13px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education */}
      <h2 className="text-green-600 font-semibold text-xl mt-10 mb-4">Education</h2>
      <div className="space-y-5">
        {edu.map((e, i) => (
          <div
            key={i}
            className="flex justify-between items-start border border-emerald-100 p-4 rounded-lg bg-white shadow-sm transition hover:shadow-lg"
          >
            <div className="flex-1">
              <h3 className="font-semibold">{e.degree}</h3>
              <p className="text-sm text-gray-700 mt-1">{e.school}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {e.badges.map((b) => (
                  <span
                    key={b}
                    className="text-[11px] px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-end ml-4">
              <span className="text-xs inline-flex items-center rounded-full border border-emerald-200 px-2 py-0.5 bg-emerald-50 text-emerald-700">
                {e.time}
              </span>
              <span className="mt-1 text-xs inline-flex items-center rounded-full border border-emerald-200 px-2 py-0.5 bg-emerald-50 text-emerald-700">
                {e.extra}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Skills with clear hover effects */}
      <h2 className="text-green-600 font-semibold text-xl mt-10 mb-4">Skills</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {/* Languages */}
        <div className="group bg-gradient-to-r from-emerald-50 to-green-100 p-5 rounded-xl shadow transition transform hover:-translate-y-1 hover:shadow-xl">
          <h3 className="font-bold text-lg mb-3 text-emerald-700">Languages</h3>
          <div className="flex flex-wrap gap-2">
            {languages.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-sm font-medium rounded-full border border-emerald-200 text-emerald-700 bg-white transition-transform duration-200 hover:scale-105 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500 hover:to-green-600"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Frameworks */}
        <div className="group bg-gradient-to-r from-rose-50 to-red-100 p-5 rounded-xl shadow transition transform hover:-translate-y-1 hover:shadow-xl">
          <h3 className="font-bold text-lg mb-3 text-rose-600">Frameworks / Libraries</h3>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 text-sm font-medium rounded-full border border-rose-200 text-rose-700 bg-white transition-transform duration-200 hover:scale-105 hover:text-white hover:bg-gradient-to-r hover:from-rose-500 hover:to-pink-600"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="group bg-gradient-to-r from-indigo-50 to-blue-100 p-5 rounded-xl shadow transition transform hover:-translate-y-1 hover:shadow-xl">
          <h3 className="font-bold text-lg mb-3 text-indigo-600">Databases & Tools</h3>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 text-sm font-medium rounded-full border border-indigo-200 text-indigo-700 bg-white transition-transform duration-200 hover:scale-105 hover:text-white hover:bg-gradient-to-r hover:from-indigo-500 hover:to-blue-600"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
