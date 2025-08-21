// src/components/Home.jsx
import { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";
import { SiExpress, SiMongodb } from "react-icons/si";
import { Link } from "react-scroll";
import { ReactTyped } from "react-typed";
import pic from "../../public/sup32a.jpg";

// tiny hook: fade/slide in when visible (no extra libs)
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

function Home() {
  const hero = useReveal(0.2);
  const photo = useReveal(0.2);

  return (
    <>
      {/* local keyframes */}
      <style>{`
        @keyframes float { 
          0% { transform: translateY(0) } 
          50% { transform: translateY(-6px) } 
          100% { transform: translateY(0) } 
        }
        .float-1 { animation: float 3.2s ease-in-out infinite; }
        .float-2 { animation: float 3.6s ease-in-out infinite; }
        .float-3 { animation: float 3.9s ease-in-out infinite; }
        .float-4 { animation: float 4.2s ease-in-out infinite; }
        .caret::after { content: "│"; margin-left: 2px; animation: blink 1s steps(2,start) infinite; }
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>

      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 pt-28 md:pt-36"
      >
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left: copy */}
          <div
            ref={hero.ref}
            className={`md:w-1/2 order-2 md:order-1 transition-all duration-700 ${
              hero.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="mb-2 text-sm uppercase tracking-wider text-gray-500">
              Welcome To My Portfolio
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 text-3xl md:text-5xl font-extrabold leading-tight">
              <span>Hello, I’m Vandna Panwar, a</span>
              <span className="caret text-red-700">
                <ReactTyped
                  className="bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600 bg-clip-text text-transparent"
                  strings={["Programmer", "Developer", "AI Enthusiast"]}
                  typeSpeed={40}
                  backSpeed={50}
                  loop
                />
              </span>
            </div>

            <p className="mt-5 text-sm md:text-base text-gray-700">
              B.Tech Electronics and Communication Engineering student at IGDTUW, Delhi.
              Passionate about Blockchain, IoT, ML, and full-stack web development.
              Worked on agri-tech research, AI in healthcare, and end-to-end web apps.
            </p>

            {/* glass info block */}
            <div className="mt-6 rounded-2xl border border-black/5 bg-white/60 backdrop-blur-md p-4 md:p-5 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Contact (kept) */}
                <div>
                  <div className="font-semibold mb-2">Contact</div>
                  <div className="flex items-center gap-4">
                    <a
                      href="mailto:vandnap435@gmail.com"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/10 hover:bg-black hover:text-white transition"
                      title="Email"
                    >
                      <FaEnvelope />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/vandnapanwar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/10 hover:bg-[#0a66c2] hover:text-white transition"
                      title="LinkedIn"
                    >
                      <FaLinkedin />
                    </a>
                    <a
                      href="https://github.com/VandnaPanwar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/10 hover:bg-black hover:text-white transition"
                      title="GitHub"
                    >
                      <FaGithub />
                    </a>
                  </div>
                </div>

                {/* Stack → whole row scrolls to Projects */}
                <Link
                  to="Projects"
                  smooth={true}
                  duration={600}
                  offset={-90}
                  className="cursor-pointer select-none"
                  title="Go to Projects"
                >
                  <div className="font-semibold mb-2">Currently working on</div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 float-1 hover:scale-110 transition">
                      <SiMongodb className="text-xl" />
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 float-2 hover:scale-110 transition">
                      <SiExpress className="text-xl" />
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 float-3 hover:scale-110 transition">
                      <FaReact className="text-xl" />
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 float-4 hover:scale-110 transition">
                      <FaNodeJs className="text-xl" />
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-emerald-700"></div>
                </Link>
              </div>
            </div>

            {/* CTAs removed as requested */}
          </div>

          {/* Right: photo */}
          <div
            ref={photo.ref}
            className={`md:w-1/2 order-1 md:order-2 flex items-center justify-center transition-all duration-700 ${
              photo.show ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="relative">
              <img
                src={pic}
                className="rounded-full md:w-[480px] md:h-[480px] w-[320px] h-[320px] object-cover shadow-xl"
                alt="Vandna Panwar"
              />
              <span className="pointer-events-none absolute inset-0 rounded-full ring-4 ring-emerald-200/50" />
            </div>
          </div>
        </div>
      </div>

      <hr className="mt-14" />
    </>
  );
}

export default Home;
