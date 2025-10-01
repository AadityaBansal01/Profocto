"use client";

import React from "react";
import Hero from "@/components/hero/Hero";

// Background particles
const ParticlesBackground = () => (
  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 overflow-hidden">
    <div className="absolute w-2 h-2 bg-white/30 rounded-full top-20 left-10 animate-bounce-slow"></div>
    <div className="absolute w-3 h-3 bg-white/20 rounded-full top-1/2 left-1/3 animate-bounce-slower"></div>
    <div className="absolute w-1.5 h-1.5 bg-white/25 rounded-full bottom-20 right-1/4 animate-bounce"></div>
  </div>
);

const TypingText = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = React.useState(0);
  const [subIndex, setSubIndex] = React.useState(0);
  const [blink, setBlink] = React.useState(true);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      if (subIndex < texts[index].length) {
        setSubIndex(subIndex + 1);
      } else {
        setTimeout(() => {
          setSubIndex(0);
          setIndex((index + 1) % texts.length);
        }, 1000);
      }
    }, 120);
    return () => clearTimeout(timeout);
  }, [subIndex, index, texts]);

  React.useEffect(() => {
    const blinkInterval = setInterval(() => setBlink(prev => !prev), 500);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <h1 className="text-4xl md:text-6xl font-bold text-white text-left">
      {texts[index].substring(0, subIndex)}
      <span className={`ml-1 ${blink ? "opacity-100" : "opacity-0"} inline-block`}>|</span>
    </h1>
  );
};

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden px-6 md:px-20">
      
      {/* Background */}
      <ParticlesBackground />

      {/* Left Content */}
      <div className="flex-1 z-20 py-16 flex flex-col justify-center">
        <TypingText
          texts={[
            "Hello, I'm NiranjanKumar.",
            "I build modern web apps.",
            "I craft professional resumes with Profocto."
          ]}
        />
        <p className="mt-6 text-white/70 max-w-lg text-lg leading-relaxed">
          Profocto is an elegant and modern resume builder application built with Next.js.
          Create professional resumes in minutes with an intuitive interface, smooth animations, and modern UI design.
        </p>
        <div className="mt-8 flex gap-4 flex-wrap">
          <a
            href="https://profocto.tech"
            target="_blank"
            className="px-6 py-3 bg-pink-500 rounded-xl shadow-lg hover:bg-pink-600 transition"
          >
            Live Demo
          </a>
          <a
            href="https://github.com/NiranjanKumar001/Profocto"
            target="_blank"
            className="px-6 py-3 border border-white/30 rounded-xl hover:bg-white/10 transition"
          >
            GitHub Repo
          </a>
        </div>
      </div>

      {/* Full Right-side Hero (transparent) */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full z-10 pointer-events-none">
        <div className="w-full h-full opacity-20">
          <Hero />
        </div>
      </div>
    </div>
  );
}
