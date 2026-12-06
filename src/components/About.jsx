import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Code2, Server, Network } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const expertise = [
  { label: 'AI & Machine Learning', Icon: Brain },
  { label: 'Software Development', Icon: Code2 },
  { label: 'Web & Backend Development', Icon: Server },
  { label: 'IT Infrastructure & Networking', Icon: Network },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.from('.about-image', {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
        .from(
          '.about-text',
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .from(
          '.about-highlight',
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.5)',
          },
          '-=0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-black px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 md:flex-row md:gap-16">

        {/* Profile image */}
        <div className="about-image relative flex w-full justify-center md:w-1/2">
          {/* Glowing aura */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/25 blur-[90px]"></div>

          <div className="group relative h-72 w-72 rounded-[3rem] bg-gradient-to-br from-orange-400 via-orange-600 to-orange-950 p-[3px] shadow-[0_0_60px_rgba(249,115,22,0.35)] md:h-[400px] md:w-[400px]">
            <div className="relative h-full w-full overflow-hidden rounded-[2.9rem] bg-black">
              <img
                src="/images/profile.png"
                alt="Aashish Singh"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Text content */}
        <div className="relative z-10 flex w-full flex-col items-start text-left md:w-1/2">
          <span className="about-text mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">
            About Me
          </span>

          <h2 className="about-text mb-8 text-4xl font-black leading-[1.05] tracking-tighter text-white md:text-5xl lg:text-6xl">
            Developer, Creator
            <br />
            &amp; Problem Solver.
            <span className="mt-3 block bg-gradient-to-r from-orange-400 to-amber-600 bg-clip-text text-2xl font-extrabold leading-tight tracking-tight text-transparent sm:text-3xl lg:text-4xl">
              Exploring Technology.
              <br />
              Building Solutions.
            </span>
          </h2>

          <p className="about-text mb-10 max-w-xl text-base font-medium leading-8 text-slate-400 md:text-lg">
            I am a Computer Science student specializing in Artificial
            Intelligence and Machine Learning, passionate about software
            development, intelligent applications, modern web technologies and
            solving real-world problems. I enjoy exploring new technologies,
            building practical projects and continuously improving my technical
            skills.
          </p>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {expertise.map(({ label, Icon }) => (
              <div
                key={label}
                className="about-highlight flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-[border-color,background-color,box-shadow] duration-300 hover:border-orange-500/60 hover:bg-orange-500/10 hover:shadow-[0_0_28px_rgba(249,115,22,0.28)]"
              >
                <div className="h-2 w-2 shrink-0 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,1)]"></div>
                <Icon className="h-5 w-5 shrink-0 text-orange-500" strokeWidth={1.8} />
                <span className="text-sm font-bold tracking-wide text-slate-200">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
