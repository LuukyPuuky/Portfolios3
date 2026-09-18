"use client";

import React, { useState } from "react";
import Image from "next/image";
import AnimatedLink from "@/components/AnimatedLink";
import InfiniteScroller from "@/components/InfiniteScroller";

const GALLERY_IMAGES = [
  { src: "/voicelytics-search.png", alt: "Voicelytics conversations search" },
  { src: "/voicelytics-dashboard.png", alt: "Voicelytics dashboard" },
  {
    src: "/voicelytics conversation.png",
    alt: "Voicelytics conversation detail",
  },
];

const Page = () => {
  const [isVideoHovered, setIsVideoHovered] = useState(false);

  return (
    <>
      <main className="flex flex-col-reverse md:flex-row min-h-screen bg-linear-to-bl from-black to-primary text-white">
        {/* Left Section - Infinite Scrolling Gallery */}
        <section className="w-full md:w-1/2 md:sticky md:top-0 md:h-screen md:border-r border-white/10 relative p-6 md:p-12 selection:bg-white selection:text-black">
          <InfiniteScroller
            speed={0.5}
            gapClassName="gap-6"
            isPaused={isVideoHovered}
            hideCursor={isVideoHovered}
            cursorTextClassName="text-black"
          >
            {GALLERY_IMAGES.map((image) => (
              <div
                key={image.src}
                className="relative w-full aspect-video rounded overflow-hidden"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading={image.src === "/voicelytics-search.png" ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            ))}
            <div
              className="relative w-full aspect-video rounded overflow-hidden cursor-auto"
              onMouseEnter={() => setIsVideoHovered(true)}
              onMouseLeave={() => setIsVideoHovered(false)}
            >
              <video
                src="/Voicelytics-video.mp4"
                aria-label="Voicelytics product video"
                controls
                muted
                preload="metadata"
                className="w-full h-full object-contain"
                
              />
            </div>
          </InfiniteScroller>
        </section>

        {/* Right Section - Text Info */}
        <section className="w-full md:w-1/2 min-h-[50vh] md:h-screen md:overflow-y-auto flex flex-col justify-between p-6 md:p-12 relative z-10 selection:bg-white selection:text-black">
          {/* Top */}
          <div className="flex flex-col sm:flex-row justify-between items-start w-full gap-4">
            <h1 className="shrink-0 whitespace-nowrap text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none">
              Voicelytics
            </h1>
            <AnimatedLink
              href="/"
              className="text-lg md:text-xl font-medium tracking-tight hover:opacity-50 transition-opacity"
            >
              Close
            </AnimatedLink>
          </div>

          {/* Middle */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 mt-20 mb-auto">
            {/* INFO column */}
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-white/50">
                  Info
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug  max-w-sm">
                  Voicelytics is a platform for recording, monitoring, and
                  analyzing voice conversations with AI agents.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  The Assignment
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug max-w-sm text-white/80">
                  Build an end-to-end voice platform: a Pipecat voice agent for
                  real-time conversations, a Next.js dashboard for monitoring
                  and analytics, and a Langfuse-based observability layer for
                  transcripts, audio, and LLM performance, deployed on AWS with
                  Terraform.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  What I&apos;ve Learned
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug max-w-sm text-white/80">
                  I gained experience in working with an AI-driven voice platform, including real-time voice interactions, dashboard development, and observability integration.
                </p>
              </div>
            </div>

            {/* Details column */}
            <div className="flex-1 space-y-12">
              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  Work
                </h3>
                <ul className="space-y-1 font-bold text-sm md:text-base ">
                  <li>Next.js / React / TypeScript / Tailwind</li>
                  <li>Voice Agent (Python, Pipecat)</li>
                  <li>Observability (Langfuse, OpenTelemetry)</li>
                  <li>Cloud Infrastructure (AWS, Terraform)</li>
                  <li>AI Integration (LLMs, Real-time Voice Processing)</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  Project Context
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug max-w-sm text-white/80">
                  School Project / Concept for client
                </p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex justify-between items-end mt-16">
            <AnimatedLink
              href="#"
              className="text-xl md:text-2xl font-medium tracking-tight hover:opacity-50 transition-opacity"
              target="_blank"
            >
              Github
            </AnimatedLink>
            <AnimatedLink
              href="/projects/branding"
              className="text-xl md:text-2xl font-medium tracking-tight hover:opacity-50 transition-opacity"
            >
              Next
            </AnimatedLink>
          </div>
        </section>
      </main>
    </>
  );
};

export default Page;
