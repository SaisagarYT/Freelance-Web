"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { GithubIcon } from "@/components/Icons";
import { PROJECTS } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KORA_EASE }}
          className="mb-10 sm:mb-12 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
            Developed Projects
          </div>
          <h1 className="mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#242424]">
            Things I&apos;ve built <span className="text-[#5DC39B]">&amp; shipped.</span>
          </h1>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#616161]">
            Web apps, code-first video pipelines, and 3D simulation workflows built to solve real problems cleanly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: KORA_EASE }}
              className="rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-2.5 flex flex-col"
            >
              <div className="flex-1 rounded-[22px] bg-[#FCFCFA] border border-[#242424]/[0.06] matte-surface-light p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#616161]">
                      {project.category} · {project.year}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.07] text-[11px] font-medium text-[#242424]">
                      {project.status}
                    </span>
                  </div>

                  <h2 className="mt-4 text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#242424]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#616161]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-[#F4F3EE] text-[12px] font-medium text-[#242424]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="pt-5 border-t border-[#242424]/[0.08] flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="h-10 px-5 rounded-full bg-[#242424] hover:bg-[#141414] text-[#FCFCFA] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Visit Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#5DC39B]" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="h-10 px-5 rounded-full bg-[#F4F3EE] hover:bg-[#EAE8E0] text-[#242424] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
