// src/components/Experiance.jsx
import { useEffect, useRef, useState } from "react";
import css from "../../public/css.jpg";

// Small hook to reveal each card when it enters the viewport (no external libs)
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, visible };
}

function ExperienceCard({ exp, index }) {
  const { ref, visible } = useReveal();
  const [open, setOpen] = useState(false);

  return (
    <div
      ref={ref}
      className={`
        relative group rounded-2xl p-[1px]
        bg-gradient-to-br from-rose-200 via-fuchsia-200 to-indigo-200
        transition-transform duration-500
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* timeline node */}
      <span className="absolute -left-6 top-10 h-5 w-5 rounded-full bg-white ring-4 ring-emerald-500" />

      <div className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
        {/* header */}
        <div className="px-6 pt-8">
          <div className="flex flex-col items-center">
            <img
              src={exp.logo}
              alt={exp.title}
              className="w-20 h-20 rounded-full border-2 border-white shadow-md"
            />
            <h2 className="text-xl font-extrabold text-gray-900 mt-3 text-center">
              {exp.title}
            </h2>
            <p className="text-sm text-gray-600">{exp.company}</p>
            <div className="mt-1 inline-flex items-center gap-2">
              <span className="text-xs inline-flex items-center rounded-full border border-emerald-200 px-2 py-0.5 bg-emerald-50 text-emerald-700">
                {exp.duration}
              </span>
            </div>
          </div>

          {/* bullets */}
          <div className="mt-5 text-sm text-gray-700">
            <ul
              className={`leading-relaxed transition-[max-height] duration-500 ease-in-out overflow-hidden ${
                open ? "max-h-[600px]" : "max-h-20"
              }`}
            >
              {exp.bullets.map((b, i) => (
                <li key={i} className="mb-2">
                  {b}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setOpen((v) => !v)}
              className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-rose-600 hover:text-rose-700"
            >
              {open ? "Show less" : "Show more"}
              <svg
                className={`h-4 w-4 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* footer (accent ring on hover) */}
        <div className="px-6 pb-6 pt-4">
          <span className="block h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        </div>
      </div>

      {/* subtle outer ring on hover */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/5 group-hover:ring-black/10 transition" />
    </div>
  );
}

export default function Experience() {
  const items = [
    {
      id: 1,
      logo: css,
      title: "Research Intern",
      company: "IGDTUW",
      duration: "Jun 2025 – Present",
      bullets: [
        "Reviewed 15+ Blockchain, IoT, and ML frameworks for precision agriculture.",
        "Proposed lightweight blockchain protocols and renewable IoT networks.",
        "Designed 3 conceptual models for climate-resilient farming (~20% yield gain).",
        "Co-authoring paper on scalable agri-tech transparency solutions.",
      ],
    },
    {
      id: 2,
      logo: css,
      title: "Research Intern",
      company: "Centre of Excellence – AI, IGDTUW",
      duration: "Jun 2024 – Jul 2024",
      bullets: [
        "Developed ML algorithms for healthcare (15,000+ records).",
        "Achieved 92% accuracy in chronic disease risk assessment.",
        "Improved model performance by ~25% via feature engineering & preprocessing.",
        "Presented findings on early-diagnosis improvements to faculty stakeholders.",
      ],
    },
  ];

  return (
    <div
      id="experience"
      className="max-w-screen-2xl mx-auto px-4 md:px-20 my-16 scroll-mt-24"
    >
      <h1 className="text-3xl font-bold mb-5">Experience</h1>

      <div className="relative pl-8">
        {/* Vertical timeline line */}
        <span className="pointer-events-none absolute left-2 top-0 bottom-0 w-[3px] rounded-full bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600" />

        <div className="grid grid-cols-1 gap-8">
          {items.map((exp, idx) => (
            <ExperienceCard key={exp.id} exp={exp} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
