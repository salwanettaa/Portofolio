import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Briefcase, Calendar, ChevronRight, X } from 'lucide-react';

interface ProfessionalExperienceSectionProps {
  onNavigate: (index: number) => void;
}

interface ProfessionalExperience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  summary: string;
  bullets: string[];
  theme: 'pink' | 'yellow';
  technologies: string[];
}

const PROFESSIONAL_EXPERIENCES: ProfessionalExperience[] = [
  {
    id: 'telkom-international',
    role: 'IT Security Intern',
    organization: 'PT Telekomunikasi Indonesia International (Telin)',
    duration: 'Sept 2026 - Dec 2026',
    summary: 'Supported ISO 27001/27701 audit readiness, built internal React/Vite security dashboard prototypes, and tracked 64+ operational deliverables (MAGENTA BUMN — Grade A, 90.7/100).',
    bullets: [
      'Compiled and reconciled ISO 27001 (ISMS) and ISO 27701 (PIMS) audit gap findings across multiple departmental Excel trackers, mapping findings to standard clauses, internal policies, designated PICs, and Statement of Applicability (SoA).',
      'Designed and developed interactive web dashboard mockups and prototypes using React and Vite (IT Security Dashboard & ISO Management Platform) to streamline audit tracking, evidence review, and posture visibility across BSSN IKAS compliance, VAPT remediation, and CSIRT readiness.',
      'Assisted the IT Security Manager in organizing, verifying, and tracking 64+ operational deliverables, remediation milestones, and bug closure tasks on Plane (internal issue tracker).',
      'Documented ISO 27001/27701 control requirements, prepared verification matrices, compiled management review decks, and drafted technical knowledge guides for internal security workflows.',
      'Completed the MAGENTA BUMN (Magang Generasi Bertalenta) internship program with a final evaluation of Grade A (Sangat Memuaskan — 90.7/100).'
    ],
    theme: 'pink',
    technologies: ['MAGENTA BUMN (Grade A)', 'ISO 27001 / 27701', 'BSSN IKAS', 'React & Vite', 'Plane', 'Excel Reconciliation']
  },
  {
    id: 'resume-reviewer',
    role: 'Resume Reviewer Intern',
    organization: 'President University',
    duration: 'Oct 2025 - Nov 2025',
    summary: 'Reviewed student resumes and delivered structured feedback to improve clarity, formatting, and role alignment.',
    bullets: [
      'Reviewed and evaluated 300+ student resumes via the university career portal, providing structured feedback on data accuracy, content clarity, formatting, and role alignment.',
      'Collaborated with career development counselors to track recurring student documentation gaps and communicate actionable guidance.'
    ],
    theme: 'yellow',
    technologies: ['Resume Review', 'Career Development', 'Structured Feedback']
  }
];

const themeStyles = {
  pink: {
    border: 'border-pink-500/20 hover:border-[#fb588f]',
    text: 'text-[#fb588f]',
    badge: 'border-[#fb588f]/30 text-[#fb588f] bg-[#fb588f]/5',
    button: 'bg-[#fb588f] hover:bg-[#fb588f]/90'
  },
  yellow: {
    border: 'border-yellow-400/20 hover:border-yellow-400',
    text: 'text-yellow-400',
    badge: 'border-yellow-400/30 text-yellow-400 bg-yellow-400/5',
    button: 'bg-yellow-400 hover:bg-yellow-300'
  }
};

export default function ProfessionalExperienceSection({ onNavigate }: ProfessionalExperienceSectionProps) {
  const [selectedExperience, setSelectedExperience] = useState<ProfessionalExperience | null>(null);

  return (
    <section
      id="page-1"
      className="snap-section relative bg-[#120b16] px-4 sm:px-6 py-12 flex flex-col justify-between overflow-y-auto text-zinc-100"
    >
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#fb588f]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-64 h-64 bg-yellow-400/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="pt-12 sm:pt-14 max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto w-full flex items-center justify-between z-10">
        <div className="flex items-center gap-2 font-mono text-[10px] lg:text-[12px] text-[#fb588f] font-bold">
          <Briefcase className="w-3.5 h-3.5 text-[#fb588f]" />
          <span>02 // EXPERIENCE</span>
        </div>
        <div className="hidden sm:block text-right font-mono text-[11px] lg:text-[13px] text-zinc-100 font-bold uppercase tracking-widest">
          PROFESSIONAL TIMELINE
        </div>
      </div>

      <div className="max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center z-10 py-4">
        <div className="mb-5">
          <h2 className="font-display font-black text-3xl sm:text-4.5xl lg:text-5xl xl:text-6xl text-[#facc15] tracking-tight rotate-[-1.5deg]">
            Professional Experience
          </h2>
          <p className="text-white text-[14px] sm:text-[15.5px] lg:text-[17px] font-semibold text-left mt-4 font-sans max-w-3xl leading-relaxed">
            Selected roles across enterprise security operations and career development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
          {PROFESSIONAL_EXPERIENCES.map((experience, index) => {
            const style = themeStyles[experience.theme];
            return (
              <button
                key={experience.id}
                type="button"
                onClick={() => setSelectedExperience(experience)}
                className={`text-left bg-[#1b0c1c]/90 border-2 rounded-3xl p-5 relative overflow-hidden flex flex-col justify-between min-h-[250px] shadow-lg hover:translate-y-[-4px] transition-all duration-300 cursor-pointer ${style.border}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-mono text-[8px] font-black uppercase tracking-widest border px-2 py-0.5 rounded-full ${style.badge}`}>
                      ROLE {String(index + 1).padStart(2, '0')}
                    </span>
                    <Briefcase className={`w-4 h-4 ${style.text}`} />
                  </div>
                  <h3 className="font-display font-bold text-white text-[17px] tracking-tight leading-snug mb-2">
                    {experience.role}
                  </h3>
                  <p className={`font-mono text-[11px] font-extrabold uppercase leading-relaxed mb-3 ${style.text}`}>
                    {experience.organization}
                  </p>
                  <p className="text-[13px] text-white font-sans leading-relaxed line-clamp-3 font-semibold">
                    {experience.summary}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-zinc-400 font-extrabold uppercase flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" /> {experience.duration}
                  </span>
                  <span className={`font-mono text-[9px] font-black uppercase tracking-wider flex items-center gap-1 ${style.text}`}>
                    DETAILS <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto z-10 border-t border-zinc-800 pt-4">
        <div className="flex justify-between items-center text-zinc-100 font-mono text-[11.5px] lg:text-[13px] font-bold">
          <div className="uppercase tracking-widest text-[#facc15] font-black">CAREER TIMELINE</div>
          <div className="flex gap-4">
            <button onClick={() => onNavigate(0)} className="hover:text-white transition-colors cursor-pointer py-1 block pr-2">
              PREVIOUS
            </button>
            <button onClick={() => onNavigate(2)} className="flex items-center gap-1 hover:text-white transition-colors py-1 cursor-pointer pr-4 text-pink-400 font-bold">
              <span>NEXT (PROJECTS)</span>
              <ArrowDown className="w-3 h-3 animate-bounce" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedExperience && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExperience(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="bg-[#1b0c1c] border-2 border-[#fb588f]/40 rounded-3xl w-full max-w-lg p-6 text-left relative overflow-y-auto max-h-[90vh] shadow-2xl z-10"
            >
              <button
                type="button"
                onClick={() => setSelectedExperience(null)}
                aria-label="Close experience details"
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mt-2 mb-5 pr-8">
                <span className="font-mono text-[9px] uppercase tracking-wide bg-[#fb588f]/10 text-[#fb588f] border border-[#fb588f]/20 px-2 py-0.5 rounded font-black">
                  {selectedExperience.duration}
                </span>
                <h3 className="font-display font-black text-white text-xl sm:text-2xl tracking-tight leading-tight mt-3">
                  {selectedExperience.role}
                </h3>
                <p className="font-sans text-xs font-bold text-yellow-400 mt-1 uppercase">
                  {selectedExperience.organization}
                </p>
              </div>

              <div className="bg-black/35 rounded-2xl border border-zinc-800 p-4 mb-4">
                <span className="font-mono text-[10.5px] font-black text-zinc-100 uppercase tracking-widest block mb-2.5">
                  RESPONSIBILITIES &amp; IMPACT
                </span>
                <ul className="space-y-3">
                  {selectedExperience.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-white text-[13.5px] leading-relaxed font-semibold font-sans">
                      <span className="text-[#fb588f] mt-1 shrink-0 font-extrabold text-[8.5px]">■</span>
                      <p>{bullet}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {selectedExperience.technologies.map((technology) => (
                  <span key={technology} className="font-mono text-[9px] text-zinc-300 border border-zinc-700 rounded-full px-2 py-1">
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setSelectedExperience(null)}
                  className="px-3.5 py-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-[9.5px] font-black cursor-pointer uppercase transition-colors"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
