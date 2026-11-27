import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { Navbar } from '@/components/Navbar';
import { InteractiveWorkBackdrop } from '@/components/InteractiveWorkBackdrop';
import { LiquidGlassSurface } from '@/components/LiquidGlassSurface';
import { ProjectVisualStage } from '@/components/StackingProjectCard';

export function generateStaticParams() {
  return PORTFOLIO_CONFIG.selectedWork.projects.map((p) => ({
    slug: p.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_CONFIG.selectedWork.projects.find((p) => p.id === slug);
  if (!project) {
    return { title: `Work | ${PORTFOLIO_CONFIG.brand.name}` };
  }
  return {
    title: `${project.title} — ${project.subtitle} | Maahir Bhavsar`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = PORTFOLIO_CONFIG.selectedWork.projects;
  const projectIndex = projects.findIndex((p) => p.id === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen w-full bg-[#F7F1E7] pb-24 pt-28 text-[#18252D] sm:pt-32">
        <InteractiveWorkBackdrop />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          {/* Back to Selected Work */}
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#293A43]/80 transition-colors duration-200 hover:text-[#C46D4E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C46D4E]"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Selected Work</span>
          </Link>

          {/* Project Header */}
          <header className="mt-8 border-b border-[#18252D]/12 pb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
              <span className="text-[#C46D4E]">
                {project.number} / {project.coverEyebrow}
              </span>
              <span className="text-[#18252D]/35">·</span>
              <span className="text-[#293A43]/80">{project.category}</span>
            </div>

            <h1 className="font-display mt-4 text-[clamp(2.6rem,5.5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#18252D]">
              {project.title}
            </h1>
            <p className="mt-3 text-lg font-medium text-[#293A43] sm:text-2xl">
              {project.subtitle}
            </p>

            {(project.status || project.achievement) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.status && (
                  <span className="liquid-glass-chip--light inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-[#18252D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#789B9A]" aria-hidden="true" />
                    {project.status}
                  </span>
                )}
                {project.achievement && (
                  <span className="liquid-glass-chip--light inline-flex items-center px-4 py-1.5 text-xs font-semibold text-[#C46D4E]">
                    {project.achievement}
                  </span>
                )}
              </div>
            )}
          </header>

          {/* Dominant Optical Glass Visual Hero */}
          <div className="mt-10">
            <LiquidGlassSurface
              maxMapEdge={720}
              config={{ blurRadius: 1.4, edgeIntensity: 0.018, rimIntensity: 0.03 }}
              className="liquid-glass-card overflow-hidden p-3"
            >
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[20px]">
                <ProjectVisualStage project={project} />
              </div>
            </LiquidGlassSurface>
          </div>

          {/* Concise Project Summary Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C46D4E]">
                Overview
              </h2>
              <p className="mt-4 text-lg leading-[1.7] text-[#18252D]/90">
                {project.overview}
              </p>

              <ul className="mt-8 space-y-3 border-t border-[#18252D]/12 pt-6">
                {project.scopeNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#293A43] sm:text-base"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C46D4E]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <LiquidGlassSurface
                maxMapEdge={640}
                className="liquid-glass--light rounded-3xl p-6 sm:p-8"
              >
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#293A43]/75">
                  Project Details
                </h2>

                <dl className="mt-5 space-y-4 divide-y divide-[#18252D]/10 text-sm">
                  <div className="pt-2">
                    <dt className="text-xs font-medium text-[#293A43]/70">Category</dt>
                    <dd className="mt-1 font-semibold text-[#18252D]">{project.category}</dd>
                  </div>

                  {project.status && (
                    <div className="pt-4">
                      <dt className="text-xs font-medium text-[#293A43]/70">Status</dt>
                      <dd className="mt-1 font-semibold text-[#18252D]">{project.status}</dd>
                    </div>
                  )}

                  {project.achievement && (
                    <div className="pt-4">
                      <dt className="text-xs font-medium text-[#293A43]/70">Recognition</dt>
                      <dd className="mt-1 font-semibold text-[#C46D4E]">{project.achievement}</dd>
                    </div>
                  )}

                  {project.technologies && project.technologies.length > 0 && (
                    <div className="pt-4">
                      <dt className="text-xs font-medium text-[#293A43]/70">Stack</dt>
                      <dd className="mt-2.5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#18252D]/14 bg-[#FFFFFF]/45 px-3 py-1 text-xs font-medium text-[#18252D]"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </LiquidGlassSurface>
            </aside>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-16 border-t border-[#18252D]/12 pt-10">
            <Link
              href={nextProject.href}
              className="group flex items-center justify-between gap-6 rounded-2xl p-4 transition-colors duration-200 hover:bg-[#E8D6B9]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C46D4E]"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C46D4E]">
                  Next Project · {nextProject.number}
                </p>
                <p className="font-display mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#18252D] sm:text-3xl">
                  {nextProject.title}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#18252D]/18 bg-[#FFFFFF]/60 text-[#18252D] transition-all duration-300 group-hover:bg-[#18252D] group-hover:text-[#F7F1E7]">
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
