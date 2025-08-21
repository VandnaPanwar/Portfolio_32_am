import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import nodejs from "../../public/node.png";
import reactjs from "../../public/reactjs.png";

export default function PortFolio() {
  const [expanded, setExpanded] = useState({});

  const projects = [
    {
      id: 1,
      logo: reactjs,
      name: "Paste App",
      short: "React + Tailwind app to manage and share snippets.",
      long:
        "Auto-updating manager; boosted engagement by 30%, reduced search time by ~50%, and improved sharing efficiency by ~60%.",
      link: "https://github.com/VandnaPanwar/Paste__App",
      tags: ["React", "Tailwind", "Productivity"],
    },
    {
      id: 2,
      logo: nodejs,
      name: "mergeEasy",
      short: "AI-assisted data merging utility (Python/Node.js).",
      long:
        "Uses Hugging Face models for column matching; cut manual effort ~80% and improved mapping efficiency ~70%.",
      link: "https://github.com/VandnaPanwar/merge-easy",
      tags: ["Node.js", "Python", "Hugging Face"],
    },
    {
      id: 3,
      logo: nodejs,
      name: "Tourist Reservation System",
      short: "C++ booking system with OOP design.",
      long:
        "Reduced manual effort ~60%; improved reusability ~40%; tested with 100+ transactions at ~99.5% reliability.",
      link: "https://github.com/VandnaPanwar/tourist-reservation-system",
      tags: ["C++", "OOP", "CLI"],
    },
  ];

  return (
    <div
      name="Projects"
      className="max-w-screen-2xl mx-auto px-4 md:px-20 mt-10"
    >
      <h1 className="text-3xl font-bold mb-5">Projects</h1>
      <span className="underline font-semibold">Featured Projects</span>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mt-6">
        {projects.map(({ id, logo, name, short, long, link, tags }) => (
          <div
            key={id}
            className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-rose-200 via-fuchsia-200 to-indigo-200"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl bg-white/80 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
              <div className="px-6 pt-6">
                <div className="flex flex-col items-center">
                  <img
                    src={logo}
                    alt={name}
                    className="w-20 h-20 rounded-full border-2 border-white shadow-md"
                  />
                  <h2 className="text-xl font-extrabold text-gray-900 mt-3 text-center">
                    {name}
                  </h2>
                </div>

                <div className="mt-3 text-sm text-gray-700">
                  <p className="leading-relaxed">{short}</p>
                  <div className={`${expanded[id] ? "block" : "hidden"} mt-2`}>
                    <p className="leading-relaxed">{long}</p>
                  </div>
                  <button
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
                    }
                    className="mt-1 text-[13px] font-semibold text-rose-600 hover:text-rose-700 underline"
                  >
                    {expanded[id] ? "Read less" : "Read more"}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-rose-50 to-indigo-50 text-gray-700 border border-rose-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-6 pb-6 pt-4">
                <a href={link} target="_blank" rel="noopener noreferrer" className="block">
                  <button className="w-full inline-flex items-center justify-center rounded-full px-6 py-2 font-semibold text-white shadow-md transition-transform duration-300 hover:scale-[1.02] bg-gradient-to-r from-fuchsia-500 via-rose-500 to-orange-500">
                    <FaGithub className="mr-2 text-lg" />
                    Source Code
                  </button>
                </a>
              </div>

              <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/5 group-hover:ring-black/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
