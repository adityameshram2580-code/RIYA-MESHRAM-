import React, { useState } from 'react';
import {
  Lightbulb,
  PenTool,
  Search,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CREATIVE_SKILLS,
  DESIGN_PROCESS,
  SOFTWARE_TOOLS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const PROCESS_ICONS = {
  Search,
  Lightbulb,
  PenTool,
  SlidersHorizontal,
  Send,
};

export const SkillsAndProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Skills & Creative Toolkit */}
      <section
        id="skills"
        className="bg-[#0d0d0d] py-20 md:py-28 border-b border-[#303030]/60"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12 md:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
                Skills &amp; Creative Toolkit
              </h2>
              <p className="mt-3 text-[15px] text-[#B5B5B5] leading-relaxed">
                Core software and creative disciplines applied across graphic design,
                editing, photography, and brand storytelling.
              </p>
            </div>
          </Reveal>

          {/* Software Tools Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {SOFTWARE_TOOLS.map((tool, index) => (
              <Reveal key={tool.name} delayMs={index * 45}>
                <div className="flex h-full flex-col justify-between border border-[#303030] bg-[#141414] p-5 transition-colors hover:border-[#E50914]/70">
                  <div
                    className={`flex h-12 w-12 items-center justify-center border font-display text-xl font-extrabold tracking-tight ${tool.accentBg} ${tool.accentText} ${tool.border}`}
                  >
                    {tool.code}
                  </div>
                  <div className="mt-5">
                    <h3 className="text-sm font-semibold text-white">{tool.name}</h3>
                    <p className="mt-1 text-xs text-[#B5B5B5] leading-relaxed">
                      {tool.focus}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Creative Disciplines Grid (No fake percentage ratings) */}
          <Reveal delayMs={80}>
            <div className="border-t border-[#303030] pt-10">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B5B5B5] mb-6">
                Core Creative Disciplines
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-4">
                {CREATIVE_SKILLS.map((skill, idx) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 border-b border-[#303030]/60 pb-3.5 text-sm text-white"
                  >
                    <span className="text-xs font-semibold text-[#E50914] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive 5-Step Creative Process */}
      <section
        id="process"
        className="bg-[#080808] py-20 md:py-28 border-b border-[#303030]/60"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
                  Workflow
                </p>
                <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] text-balance">
                  My Creative Process
                </h2>
              </div>
              <p className="max-w-sm text-sm italic text-[#B5B5B5]">
                &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
              </p>
            </div>
          </Reveal>

          {/* Interactive Timeline Grid */}
          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[28px] left-10 right-10 h-px bg-[#303030]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {DESIGN_PROCESS.map((item, idx) => {
                const Icon = PROCESS_ICONS[item.icon as keyof typeof PROCESS_ICONS];
                const isActive = activeStep === idx;
                return (
                  <Reveal key={item.step} delayMs={idx * 55}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-pressed={isActive}
                      className={`group relative z-10 flex h-full w-full flex-col border p-6 text-left transition-colors duration-200 ${
                        isActive
                          ? 'border-[#E50914] bg-[#141414]'
                          : 'border-[#303030] bg-[#0e0e0e] hover:border-white/40 hover:bg-[#141414]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`flex h-12 w-12 items-center justify-center border transition-colors ${
                            isActive
                              ? 'border-[#E50914] bg-[#E50914] text-white'
                              : 'border-[#303030] bg-[#080808] text-[#B5B5B5] group-hover:text-white'
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </div>
                        <span
                          className={`font-display text-2xl font-bold tabular-nums transition-colors ${
                            isActive ? 'text-[#E50914]' : 'text-[#525252]'
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B5B5B5]">
                        {item.summary}
                      </p>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Active Step Expanded Detail */}
          <Reveal delayMs={100}>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#303030] bg-[#141414] px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914] tabular-nums">
                  Step {DESIGN_PROCESS[activeStep].step} · {DESIGN_PROCESS[activeStep].title}
                </p>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#E5E5E5]">
                  {DESIGN_PROCESS[activeStep].detail}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => (prev - 1 + DESIGN_PROCESS.length) % DESIGN_PROCESS.length)
                  }
                  className="min-h-[38px] border border-[#303030] px-3.5 text-xs font-medium text-white hover:border-[#E50914] transition-colors"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % DESIGN_PROCESS.length)}
                  className="min-h-[38px] border border-[#303030] px-3.5 text-xs font-medium text-white hover:border-[#E50914] transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
