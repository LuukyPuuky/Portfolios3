import React from "react";
import AnimatedLink from "@/components/AnimatedLink";
import InfiniteScroller from "@/components/InfiniteScroller";
import Stack from "@/components/Stack";
import Image from "next/image";

const Page = () => {
  return (
    <>
      <main className="flex flex-col-reverse md:flex-row min-h-screen bg-linear-to-bl from-black to-primary text-white">
        {/* Left Section - Infinite Scrolling Placeholders */}
        <section className="w-full md:w-1/2 md:sticky md:top-0 md:h-screen md:border-r border-white/10 relative p-6 md:p-12 selection:bg-white selection:text-black">
          <InfiniteScroller speed={0.5}>
            <Image
              src="/vandevoort1.png"
              width={1000}
              height={1000}
              alt="Van de Voort Tuinen"
              className="w-full h-auto rounded overflow-hidden"
            />
            <Image
              src="/vandevoort2.png"
              width={1000}
              height={1000}
              alt="Van de Voort Tuinen Colors"
              className="w-full h-auto rounded overflow-hidden"
            />
            <Image
              src="/vandevoort3.png"
              width={1000}
              height={1000}
              alt="Van de Voort Tuinen Brand Guide Mission"
              className="w-full h-auto rounded overflow-hidden"
            />
            <Image
              src="/vandevoort4.png"
              width={1000}
              height={1000}
              alt="Van de Voort Tuinen"
              className="w-full h-auto rounded overflow-hidden"
            />
          </InfiniteScroller>
        </section>

        {/* Right Section - Text Info */}
        <section className="w-full md:w-1/2 min-h-[50vh] md:h-screen md:overflow-y-auto flex flex-col justify-between p-6 md:p-12 relative z-10 selection:bg-white selection:text-black">
          {/* Top */}
          <div className="flex justify-between items-start w-full gap-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none wrap-break-word max-w-[80%]">
              Van de Voort Tuinen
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
                  I created a website for Van de Voort Tuinen. They are a gardening company, and they wanted a new website.
                  
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  The Assignment
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug max-w-sm text-white/80">
                  Remake the website for Van de Voort Tuinen.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  What I&apos;ve Learned
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug max-w-sm text-white/80">
                  I learned how to make a website that will be commercially viable and user-friendly.
                 To attract real customers to their company.
                </p>
              </div>
            </div>

            {/* Details column */}
            <div className="flex-1 space-y-12">
              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  Work
                </h3>
                <ul className="space-y-1 font-bold text-sm md:text-base uppercase">
                  <li>Development</li>
                  <li></li>
                  <li>Design</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
                  Project Context
                </h3>
                <p className="font-bold text-sm md:text-base leading-snug max-w-sm text-white/80">
                  Development for client
                </p>
              </div>

              <Stack stack={["Next.js", "React", "Tailwind CSS", "Strato mailing", "Vercel"]} />
            </div>
          </div>

          {/* Bottom */}
          <div className="flex justify-between items-end mt-16">
            <AnimatedLink
              href="https://vandevoorttuinen.nl/"
              className="text-xl md:text-2xl font-medium tracking-tight hover:opacity-50 transition-opacity"
              target="_blank"
            >
              Website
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
